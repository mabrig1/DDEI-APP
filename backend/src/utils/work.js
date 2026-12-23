const { SKILLS } = require('../data/skills');
const { cleanText, isValidEmail, normalizeEmail } = require('./validation');
const { validHttpsUrl } = require('./recruitment');

/**
 * Kinds of work a graduate can be hired into. Commission-based affiliate work
 * is deliberately absent: it is tracked in the Affiliate collections and must
 * never be counted or advertised as a job.
 */
const ENGAGEMENT_TYPES = ['full-time', 'part-time', 'contract', 'internship', 'apprenticeship'];

/** How each engagement type is reported to funders. */
const REPORTING_GROUPS = {
  salariedJobs: ['full-time', 'part-time'],
  contracts: ['contract'],
  traineeships: ['internship', 'apprenticeship'],
};

const OPPORTUNITY_STATUSES = ['draft', 'published', 'closed'];
const SKILL_IDS = SKILLS.map((skill) => skill.id);

const OPPORTUNITY_TEXT_FIELDS = {
  title: 160,
  employer: 180,
  description: 5000,
  skillId: 64,
  engagementType: 32,
  pay: 160,
  location: 160,
  applyUrl: 1000,
  verificationNote: 2000,
};

/** The subset of `body` an administrator may set, cleaned and typed. */
function opportunityUpdate(body = {}) {
  const update = {};
  for (const [field, maxLength] of Object.entries(OPPORTUNITY_TEXT_FIELDS)) {
    if (body[field] !== undefined) update[field] = cleanText(body[field], maxLength);
  }
  if (body.applyEmail !== undefined) update.applyEmail = normalizeEmail(body.applyEmail);
  if (body.paidWorkConfirmed !== undefined) update.paidWorkConfirmed = body.paidWorkConfirmed === true;
  if (body.closesAt !== undefined) {
    // A plain date means "open through that day" in Nigeria (UTC+1).
    const raw = cleanText(body.closesAt, 40);
    update.closesAt = raw ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(raw) ? `${raw}T23:59:59+01:00` : raw) : null;
  }
  if (body.status !== undefined) update.status = cleanText(body.status, 32);
  return update;
}

/**
 * Drafts only need a title and employer. Publishing needs everything a graduate
 * relies on, plus a record of how the employer was checked.
 */
function opportunityError(listing, now = new Date()) {
  if (!listing.title || !listing.employer) return 'Enter the job title and the employer name.';
  if (!OPPORTUNITY_STATUSES.includes(listing.status)) return 'Choose a valid listing status.';
  if (listing.engagementType && !ENGAGEMENT_TYPES.includes(listing.engagementType)) return 'Choose a valid engagement type.';
  if (listing.skillId && !SKILL_IDS.includes(listing.skillId)) return 'Choose a valid skill track.';
  if (listing.applyUrl && !validHttpsUrl(listing.applyUrl)) return 'The application link must be a valid https:// URL.';
  if (listing.applyEmail && !isValidEmail(listing.applyEmail)) return 'Enter a valid application email.';
  if (listing.closesAt && Number.isNaN(new Date(listing.closesAt).getTime())) return 'Enter a valid closing date.';
  if (listing.status !== 'published') return null;

  if (!listing.engagementType) return 'Choose the engagement type before publishing.';
  if (!listing.description) return 'Describe the work before publishing.';
  if (!listing.location) return 'Enter the location before publishing.';
  if (!listing.pay || !listing.paidWorkConfirmed) {
    return 'State the pay and confirm it is a salary, fee or stipend, not commission only.';
  }
  if (!listing.applyUrl && !listing.applyEmail) return 'Add an application link or email before publishing.';
  if (!listing.verificationNote) return 'Record how you verified this employer before publishing.';
  if (!listing.closesAt || new Date(listing.closesAt) <= now) return 'Set a closing date in the future before publishing.';
  return null;
}

function validatePlacement(body = {}, now = new Date()) {
  const data = {
    participantName: cleanText(body.participantName, 120),
    participantEmail: normalizeEmail(body.participantEmail),
    employer: cleanText(body.employer, 180),
    jobTitle: cleanText(body.jobTitle, 160),
    engagementType: cleanText(body.engagementType, 32),
    startedAt: new Date(cleanText(body.startedAt, 40) || NaN),
    evidence: cleanText(body.evidence, 2000),
  };
  if (!data.participantName || !data.employer || !data.jobTitle) return { error: 'Enter the person, employer and job title.' };
  if (!isValidEmail(data.participantEmail)) return { error: 'Enter a valid participant email.' };
  if (!ENGAGEMENT_TYPES.includes(data.engagementType)) {
    return { error: 'Choose a valid engagement type. Commission-only work belongs in Affiliates.' };
  }
  if (Number.isNaN(data.startedAt.getTime()) || data.startedAt > now) return { error: 'Enter a start date that is not in the future.' };
  if (data.evidence.length < 10) return { error: 'Describe the evidence, for example an offer letter or employer confirmation.' };
  if (body.consent !== true) return { error: 'Confirm the participant agreed to be counted in anonymous reporting.' };
  return { data };
}

module.exports = {
  ENGAGEMENT_TYPES,
  OPPORTUNITY_STATUSES,
  REPORTING_GROUPS,
  opportunityError,
  opportunityUpdate,
  validatePlacement,
};
