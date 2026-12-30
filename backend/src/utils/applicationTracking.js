const crypto = require('crypto');
const Affiliate = require('../models/Affiliate');
const Application = require('../models/Application');
const RecruitmentApplication = require('../models/RecruitmentApplication');
const { newReference } = require('./applicationReference');

const WORK_TITLES = {
  'learning-support': 'Learning Support Assistant',
  'content-marketing': 'Content & Digital Marketing Trainee',
  'web-development': 'Web Development Trainee',
  'research-data': 'Research & Data Assistant',
  'community-success': 'Community Success Assistant',
  'sales-partnerships': 'Sales & Partnerships Ambassador',
};

const RECEIVED = 'We have your application. The team will read it. Your progress will show here.';

// Each status an administrator can set, as the applicant sees it. `step` is how
// far along the list of steps the application is; `done` means it is decided.
const KINDS = {
  course: {
    prefix: 'APP', model: Application, owner: 'user', label: 'Training application',
    title: (row) => row.track,
    steps: ['Submitted', 'Review', 'Decision'],
    statuses: {
      pending: { step: 1, label: 'Waiting for review', message: RECEIVED },
      reviewing: { step: 1, label: 'Being reviewed', message: 'The team is reading your application now.' },
      accepted: { step: 2, done: true, label: 'Accepted', message: 'Your application was accepted. Log in to see your courses.' },
      rejected: { step: 2, done: true, label: 'Not accepted', message: 'Your application was not accepted this time. You can still buy any course.' },
    },
  },
  work: {
    prefix: 'JOB', model: RecruitmentApplication, owner: 'applicant', label: 'Work With Us application',
    title: (row) => WORK_TITLES[row.role] || row.role,
    steps: ['Submitted', 'Review', 'Shortlist and interview', 'Decision'],
    statuses: {
      submitted: { step: 1, label: 'Waiting for review', message: RECEIVED },
      reviewing: { step: 1, label: 'Being reviewed', message: 'The team is reading your application now.' },
      shortlisted: { step: 2, label: 'Shortlisted', message: 'You are on the shortlist. Keep your phone on, because we will contact you.' },
      interview: { step: 2, label: 'Interview stage', message: 'You have reached the interview stage. We will agree a time with you.' },
      hired: { step: 3, done: true, label: 'Selected', message: 'You were selected. Read the role, the work and the pay before you accept.' },
      'not-selected': { step: 3, done: true, label: 'Not selected', message: 'You were not selected this time. You can apply for another track.' },
    },
  },
  affiliate: {
    prefix: 'AFF', model: Affiliate, owner: 'user', label: 'Affiliate application',
    title: () => 'DDEI affiliate programme',
    steps: ['Submitted', 'Review', 'Decision'],
    statuses: {
      pending: { step: 1, label: 'Waiting for review', message: 'We have your application. The team will read it. If you are approved, your links appear on the affiliate page.' },
      approved: { step: 2, done: true, label: 'Approved', message: 'You are an approved affiliate. Your links are on the affiliate page.' },
      rejected: { step: 2, done: true, label: 'Not approved', message: 'Your application was not approved. You can update your details and apply again.' },
      suspended: { step: 2, done: true, label: 'Suspended', message: 'Your affiliate account is suspended. Message us on WhatsApp if you think this is a mistake.' },
    },
  },
};

/** What an applicant may see. No contact details, answers or staff notes. */
function trackingView(kind, row) {
  const { label, title, steps, statuses } = KINDS[kind];
  const status = statuses[row.status] || { step: 1, label: 'In progress', message: RECEIVED };
  return {
    kind,
    reference: row.reference || null,
    label,
    title: title(row),
    status: status.label,
    message: status.message,
    decided: Boolean(status.done),
    submittedAt: row.createdAt,
    steps: steps.map((name, index) => ({
      name,
      state: index < status.step || status.done ? 'done' : index === status.step ? 'current' : 'next',
    })),
  };
}

/** Applications sent before references existed get one the first time their owner looks. */
async function withReference(kind, row) {
  if (row.reference) return row;
  const { model, prefix } = KINDS[kind];
  await model.updateOne({ _id: row._id, reference: null }, { $set: { reference: newReference(prefix) } });
  return model.findById(row._id);
}

/** Everything sent from one account, newest first. */
async function applicationsOf(userId) {
  if (!userId) return [];
  const groups = await Promise.all(Object.entries(KINDS).map(async ([kind, { model, owner }]) => {
    const rows = await model.find({ [owner]: userId }).sort({ createdAt: -1 }).limit(20);
    return Promise.all(rows.map(async (row) => trackingView(kind, await withReference(kind, row))));
  }));
  return groups.flat().sort((a, b) => b.submittedAt - a.submittedAt);
}

/** For people without an account. Both the reference and the email must match. */
async function findByReference(reference, email) {
  const code = String(reference || '').trim().toUpperCase().slice(0, 20);
  const address = String(email || '').trim().toLowerCase().slice(0, 320);
  const kind = Object.keys(KINDS).find((key) => code.startsWith(`${KINDS[key].prefix}-`));
  if (!kind || !address) return null;
  const row = await KINDS[kind].model.findOne({ reference: code });
  const digest = (value) => crypto.createHash('sha256').update(String(value)).digest();
  return row && crypto.timingSafeEqual(digest(row.email), digest(address)) ? trackingView(kind, row) : null;
}

module.exports = { WORK_TITLES, applicationsOf, findByReference, trackingView };
