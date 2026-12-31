const { COMMISSION_TERMS } = require('./affiliates');
const { promoPriceNGN, IN_PERSON } = require('../data/promoCourses/promo');
const GREETING = /\b(hi|hello|hey|good morning|good afternoon|good evening)\b/i;
const WHAT_IS = /\b(what is|what's|explain|about this|what does .*do|what do you do)\b/i;
const COST = /\b(cost|price|pricing|fee|how much|naira|₦|expensive|free)\b/i;
const DEMO = /\b(trial|free trial|try it|test it|demo|demonstration|see how it works|preview)\b/i;
const PREMIUM = /\b(premium|upgrade|subscription|subscribe)\b/i;
const SCHOLARSHIP = /\b(scholarship|can't afford|cannot afford|no money|sponsor)\b/i;
const APPLY = /\b(apply|application|sign up|signup|register|join|get started|enroll)\b/i;
const SKILLS_Q = /\b(skills?|tracks?|courses?|learn|what can i study|what do you teach)\b/i;
const TIME_Q = /\b(how long|duration|weeks|months|time.?frame)\b/i;
const EARNING_Q = /\b(earn|salary|pay|income|dollar|money)\b/i;
const INCOME_AMOUNT_Q = /\bhow much\b.*\b(earn|make|salary|income)\b/i;
const AI_ADVISOR_Q = /\b(ai advisor|advisor)\b/i;
const PORTFOLIO_Q = /\b(portfolio)\b/i;
const AFFILIATE_Q = /\b(affiliates?|referrals?|commissions?|promoters?)\b/i;
const OPPORTUNITY_Q = /\b(job|gig|client|hire|opportunity|work)\b/i;
const RECRUITMENT_Q = /\b(work with us|earn while you learn|recruit|recruitment|internship|trainee|part.?time work|join the team)\b/i;
const LOGIN_HELP = /\b(log ?in|password|forgot|reset|can't access|cannot access|locked out)\b/i;
const MISSING_ACCESS = /(?:paid|payment|charged|debited|paystack).*(?:access|activate|unlock|pending|course|not showing)|(?:access|course|subscription).*(?:payment|paid|not showing|unlock)/i;
const PAYMENT_Q = /\b(?:payment|paid|paystack|charged|receipt|transaction|activation|activate)\b/i;
const TICKET_Q = /\b(?:ticket|complaint|customer support|support request|case number|human support)\b/i;
// A business that wants the work done for it, not someone asking to learn it.
const BUSINESS_Q = /\b(hostrx|supplyhq|(?:build|make|create|set ?up|get|need|want)\b.{0,24}\b(?:online (?:shop|store)|website)|sell my (?:goods|products))\b/i;
const LEARNING_Q = /\b(learn|course|teach|training|study|class|how (?:do|can|to))\b/i;
const CONTACT_Q = /\b(contact|support|human|talk to someone|whatsapp|help me|reach you)\b/i;

const INCOME_REPLY =
  'We teach skills you can use for jobs, freelance work or your own business, but we do not promise an income. What you earn depends on your work, your clients and the market. ' +
  'Would you like to know what a specific course teaches?';

function buildHelpReply(message, history = []) {
  const text = message.trim();
  // "How much can I earn?" is about income, not our prices.
  const asksIncome = INCOME_AMOUNT_Q.test(text) && !AFFILIATE_Q.test(text) && !RECRUITMENT_Q.test(text);

  if (asksIncome) return INCOME_REPLY;

  if (BUSINESS_Q.test(text) && !LEARNING_Q.test(text)) {
    return (
      'Destiny Skills Bridge is for training. For your business, HostRx (hostrx.online) builds an online shop with its own web address for you, and SupplyHQ (supplyhq.online) lets you open your own shop page beside other sellers. ' +
      'See the prices on each site. If you would rather learn to do it yourself, ask me about our courses.'
    );
  }

  if (MISSING_ACCESS.test(text)) {
    return 'You should never need administrator approval after a verified payment. Log in to the account you used at checkout, open this Help panel and choose My Payments, then Check with Paystack. If payment was successful but access is missing, choose Support Ticket and include the payment reference. Please do not pay a second time.';
  }

  if (TICKET_Q.test(text)) {
    return 'To contact our support team, log in, choose Support Ticket below, describe your issue and submit. You will get a ticket number and can view replies here. Never share passwords, OTPs or card details. WhatsApp support is also available.';
  }

  if (PAYMENT_Q.test(text)) {
    return 'Verified Paystack payments unlock purchased training or Premium automatically. Sign in before paying so the purchase is linked to your account. After checkout, the site checks the payment and refreshes your access. Use My Payments below to verify again or open a secure support ticket if needed.';
  }

  if (CONTACT_Q.test(text)) {
    return (
      'You can reach our team directly on WhatsApp using the green chat button in the corner of this page, or submit your question there — ' +
      'a real person will get back to you.'
    );
  }

  if (LOGIN_HELP.test(text)) {
    return (
      'If you cannot log in, click "Log In" then "Forgot your password?" to reset it by email. If you never created a password ' +
      '(e.g. you applied a while ago), use the same reset flow — it works for any account on file.'
    );
  }

  if (SCHOLARSHIP.test(text)) {
    return (
      "We offer Limited Scholarships (free access to all courses) and Full Scholarships (every course plus the AI Advisor and Portfolio Builder, free) " +
      "to applicants who can't afford Premium. Mention your situation in the \"why do you want to join\" field when you apply — our team reviews every application."
    );
  }

  if (DEMO.test(text)) {
    return 'DDEI no longer offers time-limited training trials. Instead, open the How It Works demonstration at ddei.online/#demo and try a sample lesson, a real-life decision, the AI guide and a quiz. It needs no account or payment. Full course access requires verified payment or a scholarship.';
  }

  if (PREMIUM.test(text)) {
    return (
      'Premium is ₦2,000/month or ₦24,000/year. It unlocks the AI-Powered Portfolio Builder and the AI Advisor — on top of full course access. ' +
      'You can upgrade any time from the Premium section on the homepage.'
    );
  }

  if (COST.test(text)) {
    return (
      `The 2027 courses cost ₦${promoPriceNGN().toLocaleString()} each online. The same course with in-person classes is ₦${IN_PERSON.priceNGN.toLocaleString()}` +
      (IN_PERSON.details ? ` (${IN_PERSON.details}). ` : '; message us on WhatsApp for the place and dates. ') +
      "You can explore the interactive demonstration for free without signing up. For our other courses, full training is available through Premium at ₦2,000/month or ₦24,000/year, " +
      "eligible one-time course purchases, or an approved scholarship. Visit ddei.online/#demo to try a lesson and quiz before enrolling."
    );
  }

  if (AI_ADVISOR_Q.test(text)) {
    return (
      "The AI Advisor is a Premium chat feature that gives you personalized guidance on which skill to learn, realistic earning expectations, and your career path. " +
      "You'll find it further down this page once you're logged in."
    );
  }

  if (PORTFOLIO_Q.test(text)) {
    return (
      "The AI Portfolio Builder (a Premium feature) turns the projects you complete into a polished, internationally-ready portfolio summary you can send to clients."
    );
  }

  if (AFFILIATE_Q.test(text)) {
    return (
      `Graduates, students and others aged 18 or over can apply to be a DDEI affiliate at ddei.online/affiliates. It is free. Once approved, you earn ${COMMISSION_TERMS.standardRatePercent}% commission on confirmed sales of DDEI courses and HostRx online shops from your links. ` +
      'You can work from anywhere with a phone. It is commission only, not a salaried job, and earnings are not guaranteed. ' +
      'Approved affiliates can also be chosen as HostRx field marketers, who earn a ₦50,000 salary on top of commission in each month they close 4 or more shop sales.'
    );
  }

  if (RECRUITMENT_Q.test(text)) {
    return (
      'Open the “Work With Us” section and choose an opportunity track under Earn While You Learn. You can apply for trainee, project-based, internship or paid part-time opportunities. ' +
      'There is no application fee, and the role, workload and compensation will be explained before you accept an engagement. ' +
      'To earn commission by referring learners instead, see ddei.online/affiliates. That is not a salaried job.'
    );
  }

  if (OPPORTUNITY_Q.test(text)) {
    return (
      'The Job Openings section on ddei.online lists vacancies from employers we have checked, with the pay and closing date. ' +
      'If it is empty, there are no open vacancies right now. Finishing a course does not guarantee a job.'
    );
  }

  if (TIME_Q.test(text)) {
    return (
      'Tier 1 tracks (Digital Marketing, Virtual Assistance, Content Writing) take 6-8 weeks. Tier 2 tracks (AI Tools & Automation, UI/UX Design, Web Development) ' +
      'take 10-12 weeks since they go deeper technically.'
    );
  }

  if (EARNING_Q.test(text)) return INCOME_REPLY;

  if (SKILLS_Q.test(text)) {
    return (
      'We teach six skill tracks across two tiers. Tier 1 — Fast Start (6-8 weeks): Digital Marketing, Virtual Assistance & Customer Support, Content Writing & Copywriting. ' +
      'Tier 2 — High Growth (10-12 weeks): AI Tools & Automation, UI/UX & Graphic Design, Web Development Fundamentals. ' +
      'Scroll to the Skills section above, or click "Apply Now" to pick one.'
    );
  }

  if (APPLY.test(text)) {
    return (
      'To see how training works, open ddei.online/#demo for a no-login interactive lesson and quiz. You can also select Apply Now to create your account. ' +
      'Account creation does not grant paid course access; choose a plan or apply for a scholarship to access full training.'
    );
  }

  if (WHAT_IS.test(text)) {
    return (
      'Destiny Skills Bridge helps African youth learn in-demand digital skills (like Digital Marketing, AI Tools & Automation, or Web Development) and use them for work or business. ' +
      'You get courses, an AI Advisor, a Portfolio Builder, and job openings from employers we have checked.'
    );
  }

  if (GREETING.test(text) && history.length === 0) {
    return (
      "Hi! Try the interactive learning demonstration at ddei.online/#demo. You can try a sample lesson and quiz without signing in. Ask me about paid training, payments or support."
    );
  }

  return (
    "I can help with the See How It Works demonstration, training plans, scholarships, enrollment, payments or contacting support. " +
    "Could you rephrase your question, or try one of those topics?"
  );
}

module.exports = { buildHelpReply };
