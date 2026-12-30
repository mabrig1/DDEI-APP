const { FORMS, MAX_ANSWER_LENGTH, chatWithGuide, checkAnswer } = require('../utils/siteGuideAgent');

const visitorKey = (req) => String(req.userId || req.ip);

async function chat(req, res) {
  const { message, history, reference, email } = req.body;
  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ message: 'message is required' });
  }
  res.json(await chatWithGuide({
    message, history, visitor: { userId: req.userId, reference, email }, visitorKey: visitorKey(req),
  }));
}

/** Tips on one form answer, before it is sent. The answer is not saved. */
async function check(req, res) {
  const { form, role } = req.body;
  const answer = typeof req.body.answer === 'string' ? req.body.answer.trim().slice(0, MAX_ANSWER_LENGTH) : '';
  if (!Object.hasOwn(FORMS, form)) return res.status(400).json({ message: 'Unknown form.' });
  if (answer.length < 15) return res.status(400).json({ message: 'Write a sentence or two first, then I can check it.' });
  res.json(await checkAnswer({ form, answer, role, visitorKey: visitorKey(req) }));
}

module.exports = { chat, check };
