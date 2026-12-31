// The "What would you do?" decision in each lesson, from decisions1.js … 7.js.
//
//   # course id      ### Lesson title, exactly as in the course text
//   % the situation
//   + the best choice | why        - a weaker choice | why
//
// These are ungraded practice, so the answers and reasons are sent with the
// lesson and the learner gets feedback at once, even on a poor connection.
const crypto = require('crypto');

const SOURCES = [require('./decisions1'), require('./decisions2'), require('./decisions3'), require('./decisions4'), require('./decisions5'),
  require('./decisions6'), require('./decisions7')];

const hash = (text) => crypto.createHash('sha256').update(text).digest('hex');

function parseDecisions(source) {
  const byLesson = new Map();
  let courseId; let decision;
  source.split('\n').map((line) => line.trim()).filter(Boolean).forEach((line) => {
    const gap = line.indexOf(' ');
    const mark = line.slice(0, gap);
    const text = line.slice(gap + 1).trim();
    if (mark === '#') {
      courseId = text;
    } else if (mark === '###') {
      decision = { situation: '', choices: [] };
      byLesson.set(`${courseId}/${text}`, decision);
    } else if (mark === '%') {
      decision.situation = text;
    } else if (mark === '+' || mark === '-') {
      const [choice, feedback] = text.split(' | ');
      decision.choices.push({ text: choice, best: mark === '+', feedback });
    } else {
      throw new Error(`Unknown line in the lesson decisions: ${line.slice(0, 60)}`);
    }
  });
  return byLesson;
}

const DECISIONS = new Map(SOURCES.flatMap((source) => [...parseDecisions(source)]));

// Fixed order per situation, so the best choice is not always the first one.
DECISIONS.forEach((decision) => {
  decision.choices.sort((a, b) => (hash(decision.situation + a.text) < hash(decision.situation + b.text) ? -1 : 1));
});

module.exports = { DECISIONS };
