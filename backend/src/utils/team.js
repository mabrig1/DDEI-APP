const mongoose = require('mongoose');
const Affiliate = require('../models/Affiliate');
const RecruitmentApplication = require('../models/RecruitmentApplication');
const TeamDuty = require('../models/TeamDuty');
const TeamLead = require('../models/TeamLead');
const TeamReport = require('../models/TeamReport');
const { ROLES, publicRoles } = require('../data/roles');

const DAY_MS = 24 * 60 * 60 * 1000;
const isDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
const addDays = (day, days) => new Date(Date.parse(day) + days * DAY_MS).toISOString().slice(0, 10);
/** Today in Nigeria, which is UTC+1 all year. */
const today = (now = new Date()) => new Date(now.getTime() + 60 * 60 * 1000).toISOString().slice(0, 10);

/** The day, Monday or first of the month that `day` belongs to. */
function startOf(period, day) {
  if (period === 'month') return `${day.slice(0, 7)}-01`;
  if (period === 'week') return addDays(day, -((new Date(day).getUTCDay() + 6) % 7));
  return day;
}
function endOf(period, startsOn) {
  if (period === 'month') return addDays(startOf('month', addDays(startsOn, 31)), -1);
  return period === 'week' ? addDays(startsOn, 6) : startsOn;
}
/** People may finish yesterday's or last week's report, but not rewrite old ones. */
function mayReport(period, startsOn, now = today()) {
  const current = startOf(period, now);
  if (startsOn > current || startOf(period, startsOn) !== startsOn) return false;
  return period === 'day' ? startsOn >= addDays(now, -7) : startsOn >= startOf(period, addDays(current, -1));
}

const fieldMarketerNow = { status: 'approved', fieldStartedAt: { $ne: null }, fieldEndedAt: null };

/** The team roles this account holds now: chosen for a role, or an active field marketer. */
async function rolesOf(userId) {
  const [hired, field] = await Promise.all([
    RecruitmentApplication.find({ applicant: userId, status: 'hired' }).select('role').lean(),
    Affiliate.exists({ user: userId, ...fieldMarketerNow }),
  ]);
  const ids = new Set([...hired.map(({ role }) => role), ...(field ? ['field-marketer'] : [])]);
  return publicRoles.filter(({ id }) => ids.has(id));
}

/** Everyone with a dashboard, as Map of account id to { name, phone, roles }. */
async function teamMembers() {
  const [hired, field] = await Promise.all([
    RecruitmentApplication.find({ status: 'hired' }).select('applicant fullName phone role reference').lean(),
    Affiliate.find(fieldMarketerNow).select('user fullName phone').lean(),
  ]);
  const members = new Map();
  const add = (id, person, role) => {
    const key = String(id);
    if (!members.has(key)) members.set(key, { id: key, name: person.fullName, phone: person.phone, roleIds: [], roles: [] });
    if (members.get(key).roleIds.includes(role)) return;
    members.get(key).roleIds.push(role);
    members.get(key).roles.push(publicRoles.find((item) => item.id === role)?.title || role);
  };
  hired.filter(({ applicant }) => applicant).forEach((row) => add(row.applicant, row, row.role));
  field.forEach((row) => add(row.user, row, 'field-marketer'));
  // Chosen from an application sent without logging in, so no account is linked yet.
  const unlinked = hired.filter(({ applicant }) => !applicant).map(({ fullName, phone, reference }) => ({ name: fullName, phone, reference }));
  return { members, unlinked };
}

const EMPTY = { hours: 0, count: 0, daysReported: 0, pitch: 0, followup: 0, won: 0, lost: 0 };

/** Totals between two days, inclusive, as Map of account id to totals. */
async function totalsFor(userIds, from, to) {
  const user = { $in: userIds.map((id) => new mongoose.Types.ObjectId(String(id))) };
  const range = { $gte: from, $lte: to };
  const [days, events] = await Promise.all([
    TeamReport.aggregate([
      { $match: { user, period: 'day', startsOn: range } },
      { $group: { _id: '$user', hours: { $sum: '$hours' }, count: { $sum: '$count' }, daysReported: { $sum: 1 } } },
    ]),
    TeamLead.aggregate([
      { $match: { user, 'history.on': range } },
      { $unwind: '$history' },
      { $match: { 'history.on': range } },
      { $group: { _id: { user: '$user', kind: '$history.kind' }, total: { $sum: 1 } } },
    ]),
  ]);
  const totals = new Map(userIds.map((id) => [String(id), { ...EMPTY }]));
  days.forEach(({ _id, ...sums }) => Object.assign(totals.get(String(_id)), sums));
  events.forEach(({ _id, total }) => { totals.get(String(_id.user))[_id.kind] = total; });
  return totals;
}

const PERIODS = ['day', 'week', 'month'];
const REPORT_DUTY = { day: 'Write today’s report', week: 'Write this week’s report', month: 'Write this month’s report' };

/**
 * What each person has finished and not finished on `day`, and in its week and
 * month. `people` is a list of { id, roleIds }. Returns a Map by account id.
 */
async function dutyStatus(people, day = today()) {
  const user = { $in: people.map(({ id }) => new mongoose.Types.ObjectId(String(id))) };
  const starts = PERIODS.map((period) => ({ period, startsOn: startOf(period, day) }));
  const [ticks, reports, due] = await Promise.all([
    TeamDuty.find({ user, $or: starts }).lean(),
    TeamReport.find({ user, $or: starts }).lean(),
    TeamLead.aggregate([
      { $match: { user, stage: { $in: ['pitched', 'interested'] }, followUpOn: { $ne: null, $lte: day } } },
      { $group: { _id: '$user', total: { $sum: 1 } } },
    ]),
  ]);
  const mine = (rows, id, period) => rows.find((row) => String(row.user) === String(id) && row.period === period);
  return new Map(people.map(({ id, roleIds }) => {
    const roles = ROLES.filter((role) => roleIds.includes(role.id) && role.routine);
    const followUpsDue = due.find((row) => String(row._id) === String(id))?.total || 0;
    const off = Boolean(mine(ticks, id, 'day')?.off);
    const duties = Object.fromEntries(PERIODS.map((period) => {
      const done = mine(ticks, id, period)?.done || [];
      const list = roles.flatMap((role) => role.routine[period]).map((duty) => ({ ...duty, done: done.includes(duty.id) }));
      // These two are read from the records, so nobody ticks them.
      if (period === 'day' && followUpsDue) list.push({ id: null, text: `Follow up with ${followUpsDue} ${followUpsDue === 1 ? 'person' : 'people'}`, done: false });
      list.push({ id: null, text: REPORT_DUTY[period], done: Boolean(mine(reports, id, period)) });
      return [period, list];
    }));
    const { done = '', problems = '' } = mine(reports, id, 'day') || {};
    return [String(id), {
      off,
      working: !off && roles.some((role) => role.workDays.includes(new Date(day).getUTCDay())),
      followUpsDue,
      duties,
      report: done ? { done, problems } : null,
    }];
  }));
}

module.exports = { PERIODS, dutyStatus, addDays, endOf, isDate, mayReport, rolesOf, startOf, teamMembers, today, totalsFor };
