const crypto = require('crypto');
const { COMMISSION_TERMS } = require('../utils/affiliates');
const { FIELD_TERMS } = require('../utils/fieldMarketers');

const naira = (amount) => `₦${amount.toLocaleString('en-NG')}`;
const shopCommission = (FIELD_TERMS.minimumSaleNGN * COMMISSION_TERMS.standardRatePercent) / 100;

// The roles page, the application form and the AI guide all read this list.
// `routine` is the checklist on the work dashboard. AgentOS reminds people of it on
// `workDays` (1 is Monday).
const TEAM = {
  group: 'team',
  workDays: [1, 2, 3, 4, 5],
  pay: 'Agreed in writing before you start. A role can be an internship, a project with a fee, or paid part-time work.',
  hours: 'Up to 5, 10 or 20 hours a week, agreed with you. Remote, in Nsukka, or both.',
  reportsTo: 'The programme lead',
};
const PRIVACY = 'Share a learner’s phone number, email, results or messages with anyone outside the team.';
const NO_MONEY = 'Take money from a learner or customer, or give them your own account number.';

const ROLES = [
  {
    id: 'affiliate',
    group: 'sales',
    title: 'Affiliate',
    names: /\baffiliates?\b/i,
    summary: 'Share your link and earn commission when someone buys. You choose your own hours.',
    duties: [
      'Share your link for DDEI courses and HostRx shops with people who could use them.',
      'Explain what the buyer gets and what it costs, using the prices on the website.',
      'Tell people that you earn commission when they buy.',
      'Answer simple questions, and send harder ones to our WhatsApp.',
      'Check your dashboard, and tell us if a sale is missing.',
    ],
    results: ['Confirmed sales that are not refunded.', 'Buyers who got what you told them they would get.'],
    needs: ['You are 18 or older.', 'A phone, WhatsApp and people you can speak to.'],
    mustNot: [NO_MONEY, 'Promise anyone a job, an income or a grade.', 'Send spam, or call yourself our employee.'],
    pay: `${COMMISSION_TERMS.standardRatePercent}% commission on each confirmed sale, or ${COMMISSION_TERMS.bonusRatePercent}% in the month after one with ${COMMISSION_TERMS.bonusThreshold} or more sales. There is no salary.`,
    hours: 'You decide. You are self-employed.',
    reportsTo: 'The affiliate manager, for approval and payment',
    apply: 'affiliates.html',
  },
  {
    id: 'field-marketer',
    routine: {
      day: ['Visit traders and businesses', 'Record every sales pitch'],
      week: ['Plan next week’s visits', 'Check on customers whose shop opened'],
      month: ['Check your sales against your dashboard'],
    },
    group: 'sales',
    workDays: [1, 2, 3, 4, 5, 6],
    title: 'Field Marketer',
    names: /\bfield (market\w*|agents?|sales)\b/i,
    summary: 'Visit traders and small businesses, and sell them online shops in person. This is full-time work.',
    duties: [
      'Plan your visits each week: which markets, streets and businesses you will go to.',
      'Show traders how a HostRx shop works on your phone, and explain the price and the yearly renewal.',
      'Help the customer fill in the order form with your referral code.',
      'Collect what the shop needs: business name, products, prices, photos and WhatsApp number.',
      'Follow up with people who are interested until they say yes or no.',
      'Check that the customer is happy after the shop opens, and report any problem.',
      'Send a short weekly report: visits made, people interested, sales closed and problems.',
    ],
    results: [
      `${FIELD_TERMS.minimumSales} to ${FIELD_TERMS.salesForSalary} shop sales closed every month.`,
      `Each sale is paid in full, at ${naira(FIELD_TERMS.minimumSaleNGN)} or more, and not refunded.`,
      'Weekly reports sent on time.',
    ],
    needs: ['You are an approved affiliate first.', 'You can work full-time and travel in your area.', 'You speak well with traders and keep your promises.', 'A smartphone with internet.'],
    mustNot: [NO_MONEY, 'Promise a price, feature or delivery date that is not on the website.', 'Fill in an order without the customer’s agreement.'],
    pay: `Commission on every sale, which is ${naira(shopCommission)} on a ${naira(FIELD_TERMS.minimumSaleNGN)} shop at ${COMMISSION_TERMS.standardRatePercent}%. A month with ${FIELD_TERMS.salesForSalary} or more sales also pays a ${naira(FIELD_TERMS.salaryNGN)} salary. With fewer, you earn commission only.`,
    hours: 'Full-time, under a written agreement signed before you start.',
    reportsTo: 'The affiliate manager',
    apply: 'affiliates.html?field=1',
  },
  {
    ...TEAM,
    id: 'learning-support',
    routine: {
      day: ['Answer learners’ questions', 'Message learners who have stopped'],
      week: ['Help run a group study session', 'Report lessons that are unclear or wrong'],
      month: ['List learners who finished and who still need help'],
    },
    title: 'Learning Support Assistant',
    names: /\blearning support\b/i,
    summary: 'Help learners start their course, keep going and finish it.',
    duties: [
      'Welcome new learners and show them how to open their first lesson.',
      'Answer questions about lessons, quizzes and projects.',
      'Message learners who have stopped, and find out what is blocking them.',
      'Help run group study sessions and keep the attendance list.',
      'Report lessons that are unclear, wrong or not working.',
    ],
    results: ['Questions answered within one working day.', 'More learners finish the course they started.', 'A short weekly note on who needs help.'],
    needs: ['You explain things clearly and patiently.', 'You have finished at least one online course, or you know one of our subjects well.'],
    mustNot: [PRIVACY, 'Do a learner’s quiz or project for them.'],
  },
  {
    ...TEAM,
    id: 'content-marketing',
    routine: {
      day: ['Publish the post planned for today', 'Reply to comments and messages'],
      week: ['Plan next week’s posts', 'Count visits, sign-ups and sales from your posts'],
      month: ['Show which posts worked best'],
    },
    title: 'Content & Digital Marketing Trainee',
    names: /\b(content|marketing) (and |& )?(digital marketing )?trainee|content (and|&) digital marketing\b/i,
    summary: 'Make posts, videos and messages that bring the right learners to our courses.',
    duties: [
      'Plan a week of posts for WhatsApp, Facebook, Instagram and TikTok.',
      'Design graphics and edit short videos about our courses.',
      'Write captions with the correct price, end date and link.',
      'Use tracked links, so we can see which post brought sign-ups.',
      'Reply to comments, and pass serious questions to the team.',
    ],
    results: ['Posts go out on the days planned.', 'A weekly count of visits, sign-ups and sales from your posts.', 'No wrong price or claim is published.'],
    needs: ['You can use Canva, CapCut or something similar.', 'You write clear, correct English.', 'Samples of posts or videos you have made.'],
    mustNot: ['Promise income or jobs in a post.', 'Use a person’s photo or story without their permission.', 'Publish before the team approves it.'],
  },
  {
    ...TEAM,
    id: 'web-development',
    routine: {
      day: ['Test one page on a phone and a computer', 'Work on your assigned fix'],
      week: ['Send your fixes for review', 'Update the guides for what you changed'],
      month: ['Test every main page on all our sites'],
    },
    title: 'Web Development Trainee',
    names: /\bweb (development|developer) trainee|web trainee\b/i,
    summary: 'Test our websites, fix small faults and write down how things work.',
    duties: [
      'Test pages on phones and computers, and report faults with clear steps and screenshots.',
      'Fix small faults and improve pages on a separate copy, never on the live site.',
      'Test your own work before you ask for a review.',
      'Help build shop pages for HostRx customers.',
      'Write short guides, so another person can do the same task.',
    ],
    results: ['Fault reports that another person can follow.', 'Fixes that pass review and do not break other pages.'],
    needs: ['Basic HTML, CSS and JavaScript.', 'You can use GitHub, or you are ready to learn it.', 'One page or project you can show us.'],
    mustNot: ['Share passwords, keys or customer data.', 'Change a live site without approval.'],
  },
  {
    ...TEAM,
    id: 'research-data',
    routine: {
      day: ['Collect or check data for the current task'],
      week: ['Clean and back up the week’s data', 'Look for new grants and note their dates'],
      month: ['Prepare the monthly tables and charts'],
    },
    title: 'Research & Data Assistant',
    names: /\b(research (and|&) data|research assistant|data assistant)\b/i,
    summary: 'Collect and check the facts we need for reports, grants and research.',
    duties: [
      'Run learner surveys, after people have agreed to take part.',
      'Clean the data and check it for mistakes and missing answers.',
      'Make simple tables and charts for monthly reports.',
      'Find grants that fit our work, and note their dates and rules.',
      'Read published studies, and keep a correct list of sources.',
    ],
    results: ['Numbers that can be traced back to their source.', 'Reports ready on the date agreed.'],
    needs: ['You can use Excel or Google Sheets.', 'You are careful with details.', 'Experience with surveys or a school project is useful.'],
    mustNot: [PRIVACY, 'Change or invent an answer, a number or a source.'],
  },
  {
    ...TEAM,
    id: 'community-success',
    routine: {
      day: ['Welcome new members', 'Answer questions and remove spam'],
      week: ['Start one discussion or challenge', 'Collect member feedback'],
      month: ['Report how many members took part'],
    },
    title: 'Community Success Assistant',
    names: /\bcommunity (success|assistant|manager)\b/i,
    summary: 'Keep our WhatsApp and online groups friendly, safe and useful.',
    duties: [
      'Welcome new members and explain the group rules.',
      'Answer common questions, and pass payment problems to support.',
      'Start weekly discussions, challenges and shared projects.',
      'Remove spam and scams, and report anyone who asks members for money.',
      'Collect member feedback and success stories, with permission.',
    ],
    results: ['Members get a reply within one working day.', 'More members take part each month.', 'Spam and scams are removed the same day they are seen.'],
    needs: ['You are polite and calm, even when others are not.', 'You are on WhatsApp often.', 'You have helped run a group, class or club.'],
    mustNot: [PRIVACY, NO_MONEY],
  },
  {
    ...TEAM,
    id: 'sales-partnerships',
    routine: {
      day: ['Contact organisations on your list', 'Record every contact and pitch'],
      week: ['Hold or arrange meetings', 'Send the proposals you promised'],
      month: ['Review every open partnership'],
    },
    title: 'Sales & Partnerships Ambassador',
    names: /\b(ambassadors?|partnerships? (ambassador|role)|sales (and|&) partnerships?)\b/i,
    summary: 'Open doors with schools, churches, NYSC groups, companies and sponsors. For selling to individual buyers, choose Affiliate or Field Marketer.',
    duties: [
      'List organisations that could train their people with us or sponsor learners.',
      'Contact them, arrange meetings and present DDEI honestly.',
      'Write short proposals with the team.',
      'Keep a record of every contact and the next step.',
      'Pass each agreement to the programme lead to approve and sign.',
    ],
    results: ['Meetings held and proposals sent each month.', 'Partnerships agreed in writing.', 'Contact records that are up to date.'],
    needs: ['You speak and write with confidence.', 'You have contacts in a school, organisation or business community, or can build them.'],
    mustNot: ['Sign an agreement or offer a discount without approval.', NO_MONEY],
  },
].map((role) => ({
  ...role,
  apply: role.apply || `/?work=1&role=${role.id}`,
  // Each duty is known by its words, so the list can be put in another order.
  routine: role.routine && Object.fromEntries(Object.entries(role.routine).map(([period, duties]) => [period, duties.map((text) => ({
    id: crypto.createHash('sha256').update(`${role.id}:${period}:${text}`).digest('hex').slice(0, 12), text,
  }))])),
}));

/** What visitors see: not the patterns that recognise a name, or the staff checklist. */
const publicRoles = ROLES.map(({ names, routine, workDays, ...role }) => role);
const TEAM_ROLES = ROLES.filter((role) => role.group === 'team');
// "Field marketer" is checked first, because people also call field marketers affiliates.
const namedRole = (text) => ROLES.filter((role) => role.names.test(text)).sort((a, b) => (a.id === 'affiliate') - (b.id === 'affiliate'))[0] || null;

module.exports = { ROLES, TEAM_ROLES, namedRole, publicRoles };
