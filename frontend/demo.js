/* "How It Works": a visitor tries one short lesson the way a learner does.
   Everything runs in this browser. It sends nothing, saves nothing and gives no
   course access. The lesson text, decisions and quizzes are copied from the real
   courses, and a test keeps them the same. */
(() => {
  'use strict';
  const LESSONS = [
    {
      courseId: 'ecommerce-and-dropshipping', name: 'E-commerce', full: 'E-commerce and Dropshipping',
      title: 'Product Research With Evidence',
      read: 'Then test cheaply: post the item with a price to your WhatsApp status and two relevant groups, and count how many people ask to buy, not how many say "nice".',
      key: 'Measure buying questions, not compliments.',
      situation: 'You post two products on WhatsApp. The lamp gets 40 "so nice" replies. The lunch box gets 6 messages asking "how do I pay?" Which one do you test further?',
      choices: [
        ['The lamp, because far more people replied to it', 'Forty people liked it, but none asked for the price or how to pay.'],
        ['Neither, until one of them gets 100 replies', 'A total reply count hides the signal that matters. Six real buying questions are enough for a small test.'],
        ['The lunch box, because six people tried to buy', 'Buying questions are evidence of demand. Compliments cost people nothing.'],
      ],
      best: 2,
      guide: [
        ['Explain it more simply', 'Being nice is free. Asking "how do I pay?" means the person is thinking about spending money. Count those messages.'],
        ['Give me an example', 'Bola posts two bags in a church group. One gets 25 hearts. The other gets 4 people asking for the price and delivery to Ikorodu. Bola orders a small sample of the second bag.'],
        ['What should I do next?', 'Post one product with a clear price today. Tomorrow, write down two numbers: compliments and buying questions.'],
      ],
      question: 'Which is the strongest sign of demand for a product?',
      options: ['People ask how to pay when you post it with a price', 'It is trending in another country', 'Many people like and share the photo without asking anything', 'Friends say it looks nice'],
      correct: 0, why: 'Only buying behaviour shows willingness to pay.',
    },
    {
      courseId: 'graphic-design-and-branding', name: 'Graphic Design', full: 'Graphic Design and Visual Communication',
      title: 'Colour With Purpose',
      read: 'Make sure everyone can read it. Text needs strong contrast with its background; accessibility guidelines ask for at least 4.5 to 1 for normal text, and free online checkers will measure it.',
      key: 'Keep text contrast at 4.5 to 1 or better.',
      situation: 'A client wants yellow text on a white background because yellow is their brand colour. What do you suggest?',
      choices: [
        ['Yellow text with a glow effect around each letter', 'Effects make small text look blurred, especially on phones.', 'glow'],
        ['Yellow text in a larger size so that people can see it', 'Size helps slightly, but yellow on white still has very low contrast.', 'large'],
        ['Dark text, with yellow as a block or accent behind it', 'The brand colour stays visible and people can read the words.', 'dark'],
      ],
      best: 2,
      guide: [
        ['Explain it more simply', 'Contrast is how different the words look from what is behind them. Dark words on a light colour are easy to read. Yellow words on white almost disappear.'],
        ['Give me an example', 'A bakery in Enugu has a yellow logo. Its flyer uses a yellow block with dark brown words. People still see the brand, and they can read the price from across the road.'],
        ['What should I do next?', 'Open a flyer you like and turn it black and white on your phone. If you can still read every word, the contrast is good.'],
      ],
      question: 'Which text and background choice is most readable?',
      options: ['Light grey on mid grey', 'Red on green', 'Dark navy on white', 'Yellow on white'],
      correct: 2, why: 'It has strong contrast and does not depend on telling red from green.',
    },
    {
      courseId: 'virtual-assistance', name: 'Virtual Assistance', full: 'Virtual Assistance and Digital Office Management',
      title: "Managing Someone's Inbox",
      read: 'Be alert to fraud. Messages asking for urgent payment, a change of bank details, gift cards or a password should be checked by phone, using a number you already have, never the one in the message.',
      key: 'Confirm any change of bank details by phone on a known number.',
      situation: 'An email from the client\'s supplier says, "Our bank details have changed. Please pay the new account today." What do you do?',
      choices: [
        ['Reply to the email to ask if it is really them', 'If the email account was stolen, the thief will answer yes.'],
        ['Pass it to the client marked "urgent"', 'You would be helping the fraud along by adding pressure.'],
        ['Call the supplier on the number you already have', 'This is a common fraud. A known number is the check a thief cannot pass.'],
      ],
      best: 2,
      guide: [
        ['Explain it more simply', 'A thief who controls the email can answer your email. They cannot answer the phone number you saved last year. So call that number.'],
        ['Give me an example', 'Chidi gets a "new account" email at 4 pm on a Friday. Chidi calls the supplier on the number from an old invoice. The supplier never sent it, so nobody pays.'],
        ['What should I do next?', 'Make a contact list with a checked phone number for every supplier, before you need it.'],
      ],
      question: "How should an assistant access a client's Gmail?",
      options: ['By forwarding all mail to a personal account', 'Through a shared phone', 'Through delegated access', "With the client's password in a chat"],
      correct: 2, why: 'Delegation gives access that can be removed and protects the password.',
    },
  ];
  const STEPS = ['Choose', 'Read', 'Decide', 'Ask', 'Quiz', 'Certificate'];

  // Text always goes in as text, never as HTML, including the visitor's name.
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function button(className, text, onClick) {
    const node = el('button', className, text);
    node.type = 'button';
    node.addEventListener('click', onClick);
    return node;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const stage = document.getElementById('demoStage');
    if (!stage) return;
    const state = { step: 0, lesson: LESSONS[0], name: '' };

    function go(step) {
      state.step = step;
      draw();
      const box = document.getElementById('demo');
      const top = box.getBoundingClientRect().top;
      if (top < 95 || top > window.innerHeight * 0.6) box.scrollIntoView({ block: 'start' });
      stage.querySelector('h3').focus({ preventScroll: true });
    }

    function heading(text, intro) {
      const title = el('h3', 'demo-title', text);
      title.tabIndex = -1;
      return intro ? [title, el('p', 'demo-intro', intro)] : [title];
    }

    // Bring the Next button into view once it can be used.
    function show(node) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      node.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
    }

    // One question with answers. Wrong answers explain why and can be tried again.
    function answers(options, best, reply, onBest) {
      const list = el('div', 'demo-options');
      const note = el('p', 'demo-note');
      note.setAttribute('role', 'status');
      options.forEach((option, index) => {
        const choice = button('demo-option', option, () => {
          const right = index === best;
          [...list.children].forEach((other) => other.classList.remove('is-right', 'is-wrong'));
          choice.classList.add(right ? 'is-right' : 'is-wrong');
          note.replaceChildren(el('strong', '', right ? 'Good choice. ' : 'Not quite. '), document.createTextNode(reply(index)));
          if (right) onBest();
        });
        list.append(choice);
      });
      return [list, note];
    }

    function footer(label, next, locked) {
      const row = el('div', 'demo-foot');
      if (state.step) row.append(button('demo-back', 'Back', () => go(state.step - 1)));
      const forward = button('holo-btn-ink', label, next);
      forward.disabled = !!locked;
      row.append(forward);
      return { row, forward };
    }

    const screens = [
      function choose() {
        const list = el('div', 'demo-courses');
        for (const lesson of LESSONS) {
          const card = button('demo-course', undefined, () => { state.lesson = lesson; go(1); });
          const photo = el('img');
          photo.src = `/course-covers/${lesson.courseId}.webp`;
          photo.alt = '';
          photo.width = 800;
          photo.height = 450;
          photo.loading = 'lazy';
          card.append(photo, el('span', '', lesson.name));
          list.append(card);
        }
        return [...heading('Pick a skill to try', 'You will take one short lesson, the way our learners do.'), list];
      },
      function read() {
        const { lesson } = state;
        const card = el('blockquote', 'demo-read', lesson.read);
        const key = el('p', 'demo-key');
        key.append(el('strong', '', 'Remember: '), document.createTextNode(lesson.key));
        return [...heading(lesson.title, 'Lessons are short and written in plain English. This is part of a real one.'), card, key, footer('Next: use it', () => go(2)).row];
      },
      function decide() {
        const { lesson } = state;
        const { row, forward } = footer('Next: ask the guide', () => go(3), true);
        const poster = lesson.choices[0][2] ? el('div', 'demo-poster', 'Fresh bread daily') : null;
        const [list, note] = answers(lesson.choices.map((c) => c[0]), lesson.best, (i) => {
          if (poster) poster.dataset.look = lesson.choices[i][2];
          return lesson.choices[i][1];
        }, () => { forward.disabled = false; show(row); });
        return [...heading('What would you do?', lesson.situation), ...(poster ? [poster] : []), list, note, row];
      },
      function ask() {
        const { lesson } = state;
        const chat = el('div', 'demo-chat');
        chat.setAttribute('role', 'status');
        chat.append(el('p', 'demo-said', `You are studying "${lesson.title}". What would you like?`));
        const asks = el('div', 'demo-asks');
        const { row, forward } = footer('Next: quick quiz', () => go(4));
        lesson.guide.forEach(([question, reply]) => asks.append(button('holo-pill', question, (event) => {
          event.currentTarget.remove();
          chat.replaceChildren(el('p', 'demo-asked', question), el('p', 'demo-said', reply));
          (asks.firstElementChild || forward).focus({ preventScroll: true });
          show(chat);
        })));
        return [...heading('Ask your AI guide', 'It sits beside every lesson. These sample answers were written for this demo. In a course, you ask your own questions.'), chat, asks, row];
      },
      function quiz() {
        const { lesson } = state;
        const { row, forward } = footer('Next: your certificate', () => go(5), true);
        const [list, note] = answers(lesson.options, lesson.correct, (i) => (i === lesson.correct ? lesson.why : 'Read the question again and try another answer.'), () => { forward.disabled = false; show(row); });
        return [...heading('Quick quiz', lesson.question), list, note, row];
      },
      function certificate() {
        const { lesson } = state;
        const paper = el('div', 'demo-certificate');
        const name = el('p', 'demo-cert-name', state.name || 'Your name');
        paper.append(el('p', 'demo-cert-small', 'Destiny Skills Bridge'), el('p', 'demo-cert-title', 'Certificate of Completion'), name, el('p', 'demo-cert-small', 'has successfully completed'), el('p', 'demo-cert-course', lesson.full), el('span', 'demo-cert-stamp', 'Sample'));
        const label = el('label', 'demo-label', 'Type your name to see it on the certificate');
        const input = el('input', 'demo-input');
        input.maxLength = 40;
        input.autocomplete = 'off';
        input.value = state.name;
        input.addEventListener('input', () => { state.name = input.value.trim(); name.textContent = state.name || 'Your name'; });
        label.append(input);
        const row = el('div', 'demo-foot');
        const course = typeof cachedCourses === 'undefined' ? null : cachedCourses.find((c) => c.id === lesson.courseId);
        row.append(button('holo-btn-ink', course && course.price ? `Enrol for ₦${course.price.toLocaleString()}` : 'See this course', () => openMaster2027(lesson.courseId)),
          button('demo-back', 'Try another skill', () => go(0)));
        return [...heading('Finish with a certificate', 'You earn a real one by completing all 10 lessons. There are quizzes to practise with, and a final project you can show.'), paper, label, row];
      },
    ];

    function draw() {
      const rail = el('ol', 'demo-rail');
      STEPS.forEach((name, index) => {
        const item = el('li', index < state.step ? 'is-done' : '', name);
        if (index === state.step) item.setAttribute('aria-current', 'step');
        rail.append(item);
      });
      const screen = el('div', 'demo-screen');
      screen.append(...screens[state.step]());
      stage.replaceChildren(rail, el('p', 'demo-count', `Step ${state.step + 1} of ${STEPS.length}: ${STEPS[state.step]}`), screen);
    }
    draw();
  });
})();
