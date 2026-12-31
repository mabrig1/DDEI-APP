const axios = require('axios');
const { promoIsActive, promoPriceNGN } = require('../data/promoCourses/promo');

async function sendApplicationNotification(application) {
  if (!process.env.RESEND_API_KEY || !process.env.ADMIN_NOTIFY_EMAIL) return;

  try {
    await axios.post(
      'https://api.resend.com/emails',
      {
        from: process.env.RESEND_FROM_EMAIL || 'Destiny Skills Bridge <onboarding@resend.dev>',
        to: [process.env.ADMIN_NOTIFY_EMAIL],
        subject: `New application: ${application.fullName} (${application.track})`,
        html: `
          <p><strong>${application.fullName}</strong> just applied to <strong>${application.track}</strong> (${application.tier}).</p>
          <ul>
            <li>Email: ${application.email}</li>
            <li>Phone: ${application.phone}</li>
            <li>Country: ${application.country}</li>
          </ul>
          <p><strong>Why they want to join:</strong><br>${application.motivation}</p>
        `,
      },
      { headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` } }
    );
  } catch (err) {
    console.error('Failed to send application notification email:', err.response?.data || err.message);
  }
}

async function sendRecruitmentNotification(application) {
  if (!process.env.RESEND_API_KEY || !process.env.ADMIN_NOTIFY_EMAIL) return;

  try {
    await axios.post(
      'https://api.resend.com/emails',
      {
        from: process.env.RESEND_FROM_EMAIL || 'Destiny Skills Bridge <onboarding@resend.dev>',
        to: [process.env.ADMIN_NOTIFY_EMAIL],
        subject: `New Work With Us application: ${escapeHtml(application.fullName)}`,
        html: `
          <p><strong>${escapeHtml(application.fullName)}</strong> applied for <strong>${escapeHtml(application.role)}</strong>.</p>
          <ul>
            <li>Email: ${escapeHtml(application.email)}</li>
            <li>Phone: ${escapeHtml(application.phone)}</li>
            <li>Location: ${escapeHtml(application.location)}</li>
            <li>Institution: ${escapeHtml(application.institution)}</li>
            <li>Availability: ${escapeHtml(application.availability)}</li>
            <li>Work preference: ${escapeHtml(application.workPreference)}</li>
          </ul>
          <p><strong>Skills:</strong><br>${escapeHtml(application.skills)}</p>
          <p><strong>Motivation:</strong><br>${escapeHtml(application.motivation)}</p>
          <p>Review this application in the Destiny Skills Bridge admin dashboard.</p>
        `,
      },
      { headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` } }
    );
  } catch (err) {
    console.error('Failed to send recruitment notification email:', err.response?.data || err.message);
  }
}

async function sendScholarshipEmail(application, level, tempPassword) {
  if (!process.env.RESEND_API_KEY) return;

  try {
    const accessLine = level === 'full'
      ? "You've been awarded a <strong>Full Scholarship</strong> — every course plus the AI Advisor and AI Portfolio Builder are now unlocked for you, free."
      : "You've been awarded a <strong>Limited Scholarship</strong> — full access to all courses is now unlocked for you, free.";

    const credentialsBlock = tempPassword
      ? `<p>We created an account for you:</p>
         <ul><li>Email: ${application.email}</li><li>Temporary password: <strong>${tempPassword}</strong></li></ul>
         <p>Log in with these details to get started.</p>`
      : `<p>Log in with your existing Destiny Skills Bridge account (${application.email}) to access it.</p>`;

    await axios.post(
      'https://api.resend.com/emails',
      {
        from: process.env.RESEND_FROM_EMAIL || 'Destiny Skills Bridge <onboarding@resend.dev>',
        to: [application.email],
        subject: 'You have been awarded a Destiny Skills Bridge scholarship',
        html: `<p>Hi ${application.fullName},</p><p>${accessLine}</p>${credentialsBlock}`,
      },
      { headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` } }
    );
  } catch (err) {
    console.error('Failed to send scholarship notification email:', err.response?.data || err.message);
  }
}

async function sendPasswordResetEmail(user, resetUrl) {
  if (!process.env.RESEND_API_KEY) {
    console.warn('Password reset email skipped: email provider is not configured.');
    return;
  }

  try {
    await axios.post(
      'https://api.resend.com/emails',
      {
        from: process.env.RESEND_FROM_EMAIL || 'Destiny Skills Bridge <onboarding@resend.dev>',
        to: [user.email],
        subject: 'Reset your Destiny Skills Bridge password',
        html: `
          <p>Hi ${user.name},</p>
          <p>We received a request to reset your Destiny Skills Bridge password. Click below to choose a new one:</p>
          <p><a href="${resetUrl}" style="display:inline-block;background:#0A66C2;color:#fff;padding:12px 24px;border-radius:12px;text-decoration:none;font-weight:600;">Reset my password</a></p>
          <p>This link expires in 1 hour. If you didn't request this, you can safely ignore this email — your password will stay the same.</p>
        `,
      },
      { headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` } }
    );
  } catch (err) {
    console.error('Failed to send password reset email:', err.response?.data || err.message);
  }
}

async function sendCustomEmail(to, subject, message) {
  if (!process.env.RESEND_API_KEY) {
    return { ok: false, error: 'Email sending is not configured (RESEND_API_KEY is unset).' };
  }

  const html = `<p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`;

  try {
    await axios.post(
      'https://api.resend.com/emails',
      {
        from: process.env.RESEND_FROM_EMAIL || 'Destiny Skills Bridge <onboarding@resend.dev>',
        to: [to],
        subject,
        html,
      },
      { headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` } }
    );
    return { ok: true };
  } catch (err) {
    console.error('Failed to send custom email:', err.response?.data || err.message);
    return { ok: false, error: err.response?.data?.message || err.message };
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

module.exports = {
  sendApplicationNotification,
  sendRecruitmentNotification,
  sendScholarshipEmail,
  sendPasswordResetEmail,
  sendCustomEmail,
};

// Authentication email failures propagate to the controller. Never log Axios
// error objects here: their request config contains the API key and reset URL.
async function sendAdminEmail(to, subject, html, text) {
  if (!process.env.RESEND_API_KEY) throw new Error('Email provider not configured');
  const response = await axios.post('https://api.resend.com/emails', {
    from: process.env.RESEND_FROM_EMAIL || 'Destiny Skills Bridge <onboarding@resend.dev>',
    to: [to], subject, html, text,
  }, { headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` }, timeout: 10000 });
  if (!response.data?.id) throw new Error('Email provider did not accept email');
}

async function sendAdminRecoveryEmail(to, url) {
  return sendAdminEmail(to, 'Reset your DDEI administrator password',
    `<p>A password reset was requested for your DDEI administrator account.</p><p><a href="${escapeHtml(url)}">Verify your email and reset your administrator password</a></p><p>This single-use link expires in 30 minutes. Use the newest recovery email. If you did not request this, ignore it; your password has not changed.</p>`,
    `Reset your DDEI administrator password: ${url}\nThis single-use link expires in 30 minutes. If you did not request this, ignore this email.`);
}
async function sendAdminPasswordChangedEmail(to) {
  return sendAdminEmail(to, 'Your DDEI administrator password was changed',
    '<p>Your administrator password was changed and your recovery email was verified. All previous admin sessions have ended.</p><p>If you did not make this change, use the administrator recovery page immediately and secure your email account.</p>',
    'Your DDEI administrator password was changed. All previous admin sessions have ended. If this was not you, recover your account immediately and secure your email account.');
}
module.exports.sendAdminRecoveryEmail = sendAdminRecoveryEmail;
module.exports.sendAdminPasswordChangedEmail = sendAdminPasswordChangedEmail;


 // Transactional learner onboarding. Never use Resend's test sender for
 // external recipients; configure a verified sender in production.
function learnerOnboardingMessage(user, application) {
  const name = String(user.name || 'Learner').replace(/[\r\n]/g, ' ').slice(0, 120);
  const track = String(application?.track || user.track || 'your chosen programme').replace(/[\r\n]/g, ' ').slice(0, 128);
  const hasAccess = user.scholarship === 'limited' || user.scholarship === 'full' ||
    (user.isPremium && (!user.premiumExpiresAt || new Date(user.premiumExpiresAt) > new Date())) ||
    (user.purchasedCourses || []).length > 0;
  const nextStep = hasAccess
    ? 'Sign in to your existing account to review your available courses and access. You do not need to pay again for training already covered by your account.'
    : [
      `Choose how you want to learn:\n- One 2027 course: ₦${promoPriceNGN().toLocaleString('en-NG')} online${promoIsActive() ? ' until 31 January 2027' : ''}. See them at https://ddei.online/#master-2027\n- Premium, for our standard courses: ₦2,000 a month or ₦24,000 a year. See it at https://ddei.online/#premium. The 2027 courses are bought separately.`,
      'You can try a short lesson free at https://ddei.online/#demo. Pay only through Paystack on our website, and only when you decide to enrol.',
    ].join('\n\n');
  const subject = application ? 'Application received — your next step at Destiny Skills Bridge' : 'Welcome to Destiny Skills Bridge — start your learning journey';
  const text = [
    'Hello ' + name + ',',
    application ? 'Thank you for applying for ' + track + ' at Destiny Skills Bridge. Your application has been received.' : 'Thank you for registering at Destiny Skills Bridge. Your learner account is ready. Programme: ' + track + '.',
    nextStep,
    'Log in at https://ddei.online/. You do not need to register again. If you have already paid, check your payment history before paying again.',
    'Registration does not guarantee admission, employment or freelance work. If you need help, use the support options on our website.',
    'Welcome to Destiny Skills Bridge!\nDDEI Learner Support Team'
  ].join('\n\n');
  return { subject, text };
}

async function sendLearnerOnboarding(user, application = null) {
  if (process.env.WELCOME_EMAIL_ENABLED === 'false') return { ok: false, skipped: true };
  const from = process.env.RESEND_FROM_EMAIL;
  if (!process.env.RESEND_API_KEY || !from || /@resend\.dev\b/i.test(from)) {
    console.warn('Learner onboarding email skipped: configure a verified RESEND_FROM_EMAIL and RESEND_API_KEY.');
    return { ok: false, skipped: true };
  }
  if (!user?.email || !(application?._id || user._id)) return { ok: false, skipped: true };
  try {
    const { subject, text } = learnerOnboardingMessage(user, application);
    const key = application ? 'learner-application/' + application._id : 'learner-registration/' + user._id;
    const response = await axios.post('https://api.resend.com/emails', {
      from, to: [user.email], subject, text,
      html: '<p>' + escapeHtml(text).replace(/\n/g, '<br>') + '</p>',
    }, { headers: { Authorization: 'Bearer ' + process.env.RESEND_API_KEY, 'Idempotency-Key': key }, timeout: 8000 });
    if (!response.data?.id) throw new Error('Email provider did not accept message');
    return { ok: true };
  } catch (_) {
    console.warn('Learner onboarding email not accepted; registration remains saved.');
    return { ok: false };
  }
}
module.exports.sendLearnerOnboarding = sendLearnerOnboarding;
module.exports.learnerOnboardingMessage = learnerOnboardingMessage;

// Tells an applicant that we have their application. The form can be sent by
// anyone, so nothing they typed goes into this email.
async function sendApplicationReceipt(to, { reference, label, title }) {
  const from = process.env.RESEND_FROM_EMAIL;
  if (!process.env.RESEND_API_KEY || !from || /@resend\.dev\b/i.test(from)) return { ok: false };
  const text = [
    'Hello,',
    `We have received your application (${label}: ${title}).`,
    `Your reference is ${reference}. Keep it. You can check progress at https://ddei.online/applications with this reference and your email address.`,
    'Applying is free. We never ask applicants for money, a password or an OTP.',
    'Destiny Skills Bridge',
  ].join('\n\n');
  try {
    const response = await axios.post('https://api.resend.com/emails', {
      from, to: [to], subject: `Application received: ${reference}`, text,
      html: `<p>${escapeHtml(text).replace(/\n/g, '<br>')}</p>`,
    }, { headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Idempotency-Key': `application-receipt/${reference}` }, timeout: 8000 });
    return { ok: Boolean(response.data?.id) };
  } catch (_) {
    console.warn('Application receipt email not accepted; the application remains saved.');
    return { ok: false };
  }
}
module.exports.sendApplicationReceipt = sendApplicationReceipt;

/** A team member's own finished and unfinished duties. True only if the email was accepted. */
async function sendTeamReminder(to, { title, finished, unfinished }) {
  const from = process.env.RESEND_FROM_EMAIL;
  if (!process.env.RESEND_API_KEY || !from || /@resend\.dev\b/i.test(from)) return false;
  const list = (heading, items) => items.length > 0 && `${heading}\n${items.map((item) => `- ${item}`).join('\n')}`;
  const text = [title, list('Still to do:', unfinished), list('Finished:', finished), 'Open your work dashboard: https://ddei.online/team', 'Destiny Skills Bridge'].filter(Boolean).join('\n\n');
  try {
    const response = await axios.post('https://api.resend.com/emails', {
      from, to: [to], subject: unfinished.length ? 'Your duties today' : 'You finished your duties today', text,
      html: `<p>${escapeHtml(text).replace(/\n/g, '<br>')}</p>`,
    }, { headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` }, timeout: 8000 });
    return Boolean(response.data?.id);
  } catch (_) {
    console.warn('Team reminder email not accepted; the reminder is on the dashboard.');
    return false;
  }
}
module.exports.sendTeamReminder = sendTeamReminder;
