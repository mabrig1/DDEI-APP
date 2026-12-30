const mongoose = require('mongoose');
const Affiliate = require('../models/Affiliate');
const RecruitmentApplication = require('../models/RecruitmentApplication');
const TeamDuty = require('../models/TeamDuty');
const TeamLead = require('../models/TeamLead');
const TeamReminder = require('../models/TeamReminder');
const TeamReport = require('../models/TeamReport');
const User = require('../models/User');
const { LEAD_PRODUCTS, LEAD_STAGES } = require('../models/TeamLead');
const { FIELD_TERMS, fieldRecords } = require('../utils/fieldMarketers');
const { draftReport } = require('../utils/siteGuideAgent');
const { cleanText } = require('../utils/validation');
const { PERIODS, addDays, dutyStatus, endOf, isDate, mayReport, rolesOf, startOf, teamMembers, today, totalsFor } = require('../utils/team');

const MAX_OPEN_LEADS = 500;
const bad = (res, message, status = 400) => res.status(status).json({ message });
const validId = (id) => typeof id === 'string' && mongoose.isValidObjectId(id);

/** Only people who hold a team role now. Checked on every request, so access ends with the role. */
async function requireTeam(req, res, next) {
  req.teamRoles = await rolesOf(req.userId);
  if (!req.teamRoles.length) return bad(res, 'This dashboard is for people who have been given a role on the team.', 403);
  return next();
}

const reportView = ({ _id, period, startsOn, done, problems, next, hours, count, managerNote, reviewedAt, updatedAt }) => ({
  id: _id, period, startsOn, done, problems, next, hours, count, managerNote, reviewedAt, updatedAt,
});
const leadView = ({ _id, name, contact, place, product, pitch, stage, followUpOn, history, createdAt }) => ({
  id: _id, name, contact, place, product, pitch, stage, followUpOn, history, createdAt,
});

/** Totals for the day, week and month that contain `day`. */
async function allTotals(userId, day) {
  const values = await Promise.all(PERIODS.map(async (period) => {
    const from = startOf(period, day);
    return (await totalsFor([userId], from, endOf(period, from))).get(String(userId));
  }));
  return Object.fromEntries(PERIODS.map((period, index) => [period, values[index]]));
}

/** HostRx sales that count towards the salary. These come from paid orders, not from what the person typed. */
async function confirmedSales(userId) {
  const affiliate = await Affiliate.findOne({ user: userId, fieldStartedAt: { $ne: null } }).lean();
  if (!affiliate) return null;
  const record = (await fieldRecords([affiliate])).get(String(affiliate._id));
  return record.active ? { thisMonth: record.salesThisMonth, needed: FIELD_TERMS.salesForSalary, salaryNGN: FIELD_TERMS.salaryNGN } : null;
}

async function workOf(userId) {
  const day = today();
  const [totals, reports, open, closed, sales] = await Promise.all([
    allTotals(userId, day),
    TeamReport.find({ user: userId }).sort({ startsOn: -1, updatedAt: -1 }).limit(120).lean(),
    TeamLead.find({ user: userId, stage: { $in: ['pitched', 'interested'] } }).sort({ createdAt: -1 }).limit(MAX_OPEN_LEADS).lean(),
    TeamLead.find({ user: userId, stage: { $in: ['won', 'lost'] } }).sort({ updatedAt: -1 }).limit(50).lean(),
    confirmedSales(userId),
  ]);
  return {
    today: day,
    periods: Object.fromEntries(PERIODS.map((period) => [period, startOf(period, day)])),
    totals,
    confirmedSales: sales,
    reports: reports.map(reportView),
    leads: [...open, ...closed].map(leadView),
  };
}

/** The checklist for one account, as the dashboard shows it. */
async function checklist(req) {
  const { off, working, duties } = (await dutyStatus([{ id: req.userId, roleIds: req.teamRoles.map(({ id }) => id) }])).get(String(req.userId));
  return { off, working, duties };
}

async function getDashboard(req, res) {
  const user = await User.findById(req.userId).select('name').lean();
  if (!user) return bad(res, 'Log in again.', 401);
  const [work, tasks, reminder] = await Promise.all([
    workOf(req.userId),
    checklist(req),
    TeamReminder.findOne({ user: req.userId, day: today() }).sort({ createdAt: -1 }).select('title finished unfinished moment createdAt -_id').lean(),
  ]);
  return res.json({ name: user.name, roles: req.teamRoles, ...work, tasks, reminder });
}

/**
 * Link a role to this account, for someone who applied without logging in. The
 * reference was shown only to the applicant, and the email must match too.
 */
async function claimRole(req, res) {
  const user = await User.findById(req.userId).select('email').lean();
  const reference = cleanText(req.body.reference, 20).toUpperCase();
  const linked = user && reference && await RecruitmentApplication.findOneAndUpdate(
    { reference, email: user.email, status: 'hired', applicant: null },
    { $set: { applicant: req.userId } }
  );
  if (!linked) return bad(res, 'We found no role for that reference and your account email. Check the reference, or message us on WhatsApp.', 404);
  return res.json({ linked: true });
}

async function saveReport(req, res) {
  const { period, startsOn } = req.body;
  if (!PERIODS.includes(period) || typeof startsOn !== 'string' || !isDate(startsOn)) return bad(res, 'Choose a day, week or month.');
  if (!mayReport(period, startsOn)) return bad(res, 'You can report on the last 7 days, this week, last week, this month or last month.');
  const report = {
    done: cleanText(req.body.done, 4000),
    problems: cleanText(req.body.problems, 4000),
    next: cleanText(req.body.next, 4000),
  };
  if (report.done.length < 10) return bad(res, 'Say what you did, in at least one sentence.');
  if (period === 'day') {
    report.hours = Number(req.body.hours || 0);
    report.count = Number(req.body.count || 0);
    if (!(report.hours >= 0 && report.hours <= 24)) return bad(res, 'Hours must be between 0 and 24.');
    if (!Number.isInteger(report.count) || report.count < 0 || report.count > 500) return bad(res, 'Enter a whole number between 0 and 500.');
  }
  // A changed report needs to be read again.
  const saved = await TeamReport.findOneAndUpdate(
    { user: req.userId, period, startsOn },
    { $set: { ...report, reviewedAt: null } },
    { upsert: true, returnDocument: 'after', runValidators: true }
  );
  return res.json({ report: reportView(saved), totals: await allTotals(req.userId, today()), tasks: await checklist(req) });
}

/** Tick or untick a duty for the current day, week or month, or say you are off today. */
async function setDuty(req, res) {
  const { period, id, done, off } = req.body;
  const key = (which) => ({ user: req.userId, period: which, startsOn: startOf(which, today()) });
  if (typeof off === 'boolean') {
    await TeamDuty.updateOne(key('day'), { $set: { off } }, { upsert: true });
    return res.json({ tasks: await checklist(req) });
  }
  const known = PERIODS.includes(period) && typeof id === 'string' && typeof done === 'boolean'
    && (await checklist(req)).duties[period].some((duty) => duty.id === id);
  if (!known) return bad(res, 'That duty is not on your list.');
  await TeamDuty.updateOne(key(period), done ? { $addToSet: { done: id } } : { $pull: { done: id } }, { upsert: true });
  return res.json({ tasks: await checklist(req) });
}

/** A first draft of a weekly or monthly report from the daily ones. Nothing is saved. */
async function draft(req, res) {
  const { period, startsOn } = req.body;
  if (!['week', 'month'].includes(period) || typeof startsOn !== 'string' || !isDate(startsOn) || !mayReport(period, startsOn)) return bad(res, 'Choose this week, last week, this month or last month.');
  const to = endOf(period, startsOn);
  const [days, totals] = await Promise.all([
    TeamReport.find({ user: req.userId, period: 'day', startsOn: { $gte: startsOn, $lte: to } }).sort({ startsOn: 1 }).lean(),
    totalsFor([req.userId], startsOn, to),
  ]);
  if (!days.length) return bad(res, 'Save at least one daily report for this period first.');
  return res.json(await draftReport({ period, days, totals: totals.get(String(req.userId)), visitorKey: `team:${req.userId}` }));
}

function followUpDay(value) {
  if (!value) return { day: null };
  if (typeof value !== 'string' || !isDate(value) || value < today() || value > addDays(today(), 366)) return { error: 'Choose a follow-up date from today onwards.' };
  return { day: value };
}

async function createLead(req, res) {
  const lead = {
    name: cleanText(req.body.name, 160),
    contact: cleanText(req.body.contact, 160),
    place: cleanText(req.body.place, 160),
    product: req.body.product,
    pitch: cleanText(req.body.pitch, 2000),
    stage: req.body.stage || 'pitched',
  };
  const follow = followUpDay(req.body.followUpOn);
  if (!lead.name) return bad(res, 'Enter the name of the person or business.');
  if (!LEAD_PRODUCTS.includes(lead.product)) return bad(res, 'Choose what you offered.');
  if (lead.pitch.length < 10) return bad(res, 'Write what you said, in at least one sentence.');
  if (!LEAD_STAGES.includes(lead.stage)) return bad(res, 'Choose how they answered.');
  if (follow.error) return bad(res, follow.error);
  if (await TeamLead.countDocuments({ user: req.userId, stage: { $in: ['pitched', 'interested'] } }) >= MAX_OPEN_LEADS) return bad(res, 'You have 500 open follow-ups. Close some before you add more.');
  const on = today();
  const closed = ['won', 'lost'].includes(lead.stage);
  const saved = await TeamLead.create({
    ...lead,
    user: req.userId,
    followUpOn: closed ? null : follow.day,
    history: [{ on, kind: 'pitch', note: '' }, ...(closed ? [{ on, kind: lead.stage, note: '' }] : [])],
  });
  return res.status(201).json({ lead: leadView(saved), totals: await allTotals(req.userId, on), tasks: await checklist(req) });
}

/** Record a follow-up: what happened, how they feel now and when to go back. */
async function followUp(req, res) {
  const { stage } = req.body;
  if (!validId(req.params.id)) return bad(res, 'Follow-up not found.', 404);
  if (!LEAD_STAGES.includes(stage)) return bad(res, 'Choose how they answered.');
  const note = cleanText(req.body.note, 1000);
  if (note.length < 3) return bad(res, 'Write a few words about what happened.');
  const follow = followUpDay(req.body.followUpOn);
  if (follow.error) return bad(res, follow.error);
  const closed = ['won', 'lost'].includes(stage);
  const on = today();
  const events = [{ on, kind: 'followup', note }, ...(closed ? [{ on, kind: stage, note: '' }] : [])];
  // Only an open one, so a sale cannot be counted twice.
  const saved = await TeamLead.findOneAndUpdate(
    { _id: req.params.id, user: req.userId, stage: { $in: ['pitched', 'interested'] }, 'history.198': { $exists: false } },
    { $set: { stage, followUpOn: closed ? null : follow.day }, $push: { history: { $each: events } } },
    { returnDocument: 'after', runValidators: true }
  );
  if (!saved) return bad(res, 'This one is already closed.', 409);
  return res.json({ lead: leadView(saved), totals: await allTotals(req.userId, on), tasks: await checklist(req) });
}

async function deleteLead(req, res) {
  if (!validId(req.params.id)) return bad(res, 'Follow-up not found.', 404);
  const { deletedCount } = await TeamLead.deleteOne({ _id: req.params.id, user: req.userId });
  if (!deletedCount) return bad(res, 'Follow-up not found.', 404);
  return res.json({ totals: await allTotals(req.userId, today()), tasks: await checklist(req) });
}

// ── For the administrator ─────────────────────────────────────────────────

async function listTeam(req, res) {
  const day = today();
  const { members, unlinked } = await teamMembers();
  const ids = [...members.keys()];
  const [week, month, overdue, reports] = await Promise.all([
    totalsFor(ids, startOf('week', day), day),
    totalsFor(ids, startOf('month', day), day),
    TeamLead.aggregate([
      { $match: { user: { $in: ids.map((id) => new mongoose.Types.ObjectId(id)) }, stage: { $in: ['pitched', 'interested'] }, followUpOn: { $ne: null, $lt: day } } },
      { $group: { _id: '$user', total: { $sum: 1 } } },
    ]),
    TeamReport.aggregate([
      { $match: { user: { $in: ids.map((id) => new mongoose.Types.ObjectId(id)) } } },
      { $group: { _id: '$user', last: { $max: { $cond: [{ $eq: ['$period', 'day'] }, '$startsOn', null] } }, unread: { $sum: { $cond: [{ $eq: [{ $ifNull: ['$reviewedAt', null] }, null] }, 1, 0] } } } },
    ]),
  ]);
  const byUser = (rows, id) => rows.find((row) => String(row._id) === id);
  return res.json({
    today: day,
    unlinked,
    team: [...members.values()].map((member) => ({
      ...member,
      week: week.get(member.id),
      month: month.get(member.id),
      overdue: byUser(overdue, member.id)?.total || 0,
      lastDaily: byUser(reports, member.id)?.last || null,
      unread: byUser(reports, member.id)?.unread || 0,
    })),
  });
}

async function getMemberWork(req, res) {
  if (!validId(req.params.id)) return bad(res, 'Team member not found.', 404);
  return res.json(await workOf(req.params.id));
}

async function reviewReport(req, res) {
  if (!validId(req.params.id)) return bad(res, 'Report not found.', 404);
  const saved = await TeamReport.findByIdAndUpdate(
    req.params.id,
    { $set: { managerNote: cleanText(req.body.managerNote, 2000), reviewedAt: new Date() } },
    { returnDocument: 'after' }
  );
  return saved ? res.json({ report: reportView(saved) }) : bad(res, 'Report not found.', 404);
}

module.exports = { claimRole, createLead, deleteLead, draft, followUp, getDashboard, getMemberWork, listTeam, requireTeam, reviewReport, saveReport, setDuty };
