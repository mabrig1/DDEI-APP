// "How to do it" for every lesson, from workshop1.js … 7.js.
//
//   # course id      ### Lesson title, exactly as in the course text
//   ~ one step       & the worked example (one line; ⏎ starts a new line)
//   x a common mistake
const SOURCES = [
  require('./workshop1'), require('./workshop2'), require('./workshop3'), require('./workshop4'), require('./workshop5'),
  require('./workshop6'), require('./workshop7'),
];

function parseWorkshops(source) {
  const byLesson = new Map();
  let courseId; let workshop;
  source.split('\n').map((line) => line.trim()).filter((line) => line).forEach((line) => {
    const gap = line.indexOf(' ');
    const mark = line.slice(0, gap);
    const text = line.slice(gap + 1).trim();
    if (mark === '#') {
      courseId = text;
    } else if (mark === '###') {
      workshop = { steps: [], example: '', mistakes: [] };
      byLesson.set(`${courseId}/${text}`, workshop);
    } else if (mark === '~') {
      workshop.steps.push(text);
    } else if (mark === '&') {
      workshop.example = text.replace(/\s*⏎\s?/g, '\n');
    } else if (mark === 'x') {
      workshop.mistakes.push(text);
    } else {
      throw new Error(`Workshop line without a mark: ${line.slice(0, 80)}`);
    }
  });
  return byLesson;
}

const WORKSHOPS = new Map(SOURCES.flatMap((source) => [...parseWorkshops(source)]));

module.exports = { WORKSHOPS };
