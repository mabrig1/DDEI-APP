const TeamReminder = require('../models/TeamReminder');
const User = require('../models/User');
const { sendTeamReminder } = require('../utils/mailer');
const { PERIODS, addDays, dutyStatus, startOf, teamMembers, today, totalsFor } = require('../utils/team');

const EMAILS_AT_ONCE = 5;
const texts = (duties, done) => duties.filter((duty) => duty.done === done).map(({ text }) => text);

/** Weekly duties are due from Friday, and monthly ones in the last three days of the month. */
function periodsDue(day) {
  const weekday = new Date(day).getUTCDay();
  return ['day', ...(weekday === 0 || weekday >= 5 ? ['week'] : []), ...(startOf('month', addDays(day, 3)) !== startOf('month', day) ? ['month'] : [])];
}

async function currentTeam(day) {
  const { members, unlinked } = await teamMembers();
  const people = [...members.values()];
  return { people, unlinked, status: await dutyStatus(people, day) };
}

/**
 * What everyone has finished and not finished, for AgentOS to report to the owner.
 * Customers' names and numbers are left out.
 */
async function teamStatus(req, res) {
  const day = today();
  const { people, unlinked, status } = await currentTeam(day);
  const ids = people.map(({ id }) => id);
  const [totals, reminders] = await Promise.all([
    Promise.all(PERIODS.map((period) => totalsFor(ids, startOf(period, day), day))),
    TeamReminder.find({ day }).select('user moment emailed').lean(),
  ]);
  return res.json({
    day,
    due: periodsDue(day),
    unlinked: unlinked.map(({ name }) => name),
    people: people.map(({ id, name, phone, roles }) => {
      const { duties, report, ...rest } = status.get(id);
      const sent = reminders.filter((reminder) => String(reminder.user) === id);
      return {
        id, name, phone, roles, ...rest,
        report: report && { done: report.done.slice(0, 600), problems: report.problems.slice(0, 400) },
        ...Object.fromEntries(PERIODS.map((period, index) => [period, {
          finished: texts(duties[period], true), unfinished: texts(duties[period], false), totals: totals[index].get(id),
        }])),
        reminded: sent.length,
        emailed: sent.some((reminder) => reminder.emailed),
      };
    }),
  });
}

/** Leave a reminder on each working person's dashboard, and email it if a sender is set up. */
async function remindTeam(req, res) {
  const { moment } = req.body || {};
  if (!['morning', 'evening'].includes(moment)) return res.status(400).json({ message: 'Choose morning or evening.' });
  const day = today();
  const { people, status } = await currentTeam(day);
  const working = people.filter(({ id }) => status.get(id).working);
  const accounts = await User.find({ _id: { $in: working.map(({ id }) => id) } }).select('email').lean();
  let reminded = 0;
  let emailed = 0;

  const remind = async ({ id, name }) => {
    const { duties } = status.get(id);
    const listed = periodsDue(day).flatMap((period) => duties[period]);
    const finished = texts(listed, true);
    const unfinished = texts(listed, false);
    const first = name.split(' ')[0];
    const title = moment === 'morning' ? `Good morning, ${first}. You have ${unfinished.length} ${unfinished.length === 1 ? 'duty' : 'duties'} to finish.`
      : unfinished.length ? `${first}, you finished ${finished.length} of ${listed.length} duties. ${unfinished.length} left.`
        : `Well done, ${first}. You finished everything on your list.`;
    // The unique index makes this true only once for each person, day and time.
    const created = await TeamReminder.updateOne(
      { user: id, day, moment }, { $setOnInsert: { title, finished, unfinished } }, { upsert: true }
    );
    if (!created.upsertedCount) return;
    reminded += 1;
    const email = accounts.find((account) => String(account._id) === id)?.email;
    if (email && await sendTeamReminder(email, { title, finished, unfinished })) {
      emailed += 1;
      await TeamReminder.updateOne({ user: id, day, moment }, { $set: { emailed: true } });
    }
  };
  for (let start = 0; start < working.length; start += EMAILS_AT_ONCE) {
    await Promise.all(working.slice(start, start + EMAILS_AT_ONCE).map(remind));
  }
  return res.json({ ok: true, day, reminded, emailed });
}

module.exports = { periodsDue, remindTeam, teamStatus };
