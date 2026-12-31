// Writes catalog.json: the parts of every lesson that the studio teaches from.
// Run it after changing a course:   node course-studio/export_catalog.js
const fs = require('fs');
const path = require('path');
const { COURSES } = require('../backend/src/data/courseCatalog');

const plain = (text) => String(text).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// 2027 lessons carry a real-life decision. Older ones borrow a question from their module's quiz.
function challenge(mod, lesson, index) {
  if (lesson.decision) {
    const { situation, choices } = lesson.decision;
    return {
      question: plain(situation),
      choices: choices.map((choice) => plain(choice.text)),
      best: choices.findIndex((choice) => choice.best),
      why: plain(choices.find((choice) => choice.best).feedback),
    };
  }
  const { questions } = mod.quiz;
  const item = questions[index % questions.length];
  return {
    question: plain(item.question), choices: item.options.map(plain), best: item.correctIndex, why: plain(item.explanation || ''),
  };
}

const seen = new Set();
const courses = COURSES.map((course) => ({
  id: course.id,
  title: plain(course.title),
  description: plain(course.description),
  category: plain(course.category),
  collection: course.collection || null,
  certified: Boolean(course.isCertified),
  hours: course.estimatedHours,
  modules: course.modules.length,
  lessonCount: course.modules.reduce((sum, mod) => sum + mod.lessons.length, 0),
  moduleTitles: course.modules.map((mod) => plain(mod.title)),
  lessons: course.modules.flatMap((mod, m) => mod.lessons.flatMap((lesson, index) => {
    const body = lesson.content.map(plain).filter((text) => text && !text.startsWith('Your task:')).slice(0, 3);
    // Several older courses share the same lesson. Teach it once, so no two videos are alike.
    const key = body.join('\n');
    if (seen.has(key) || /^Practical lab\b/.test(lesson.title)) return []; // lab pages are instructions, not lessons
    seen.add(key);
    return [{
      id: lesson.id, title: plain(lesson.title), module: m + 1, body,
      takeaways: (lesson.keyTakeaways || []).map(plain).slice(0, 3),
      challenge: challenge(mod, lesson, index),
    }];
  })),
}));

const file = path.join(__dirname, 'catalog.json');
fs.writeFileSync(file, `${JSON.stringify({ courses }, null, 1)}\n`);
console.log(`${file}: ${courses.length} courses, ${courses.reduce((n, c) => n + c.lessons.length, 0)} different lessons`);
