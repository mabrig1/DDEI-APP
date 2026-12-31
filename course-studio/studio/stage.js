// Runs inside the recorded page. Everything on screen is worked out from the
// time `t` alone, so any frame can be drawn on its own and in any order.
(() => {
  const clamp = (value) => Math.min(1, Math.max(0, value));
  const part = (t, start, length) => clamp((t - start) / length);
  const easeOut = (x) => 1 - (1 - x) ** 3;
  const easeInOut = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
  // Steady scrolling with a soft start and stop, so people can read along.
  const glide = (x) => { const e = 0.12; const v = 1 / (1 - e); if (x < e) return (v * x * x) / (2 * e); if (x > 1 - e) return 1 - (v * (1 - x) ** 2) / (2 * e); return v * (x - e / 2); };
  // Goes a little too far and settles, so things seem to pop in.
  const spring = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2);
  const chance = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  const mix = (a, b, x) => a + (b - a) * x;
  const round = (value, digits = 2) => Number(value.toFixed(digits));
  // Straight quotes become curly ones; the heading font draws a straight opening quote like a closing one.
  const curl = (text) => String(text).replace(/(^|[\s(\[])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[“])'/g, '$1‘').replace(/'/g, '’');
  const esc = (text) => curl(text).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  // The last word of a title in yellow.
  const lit = (text) => esc(text).replace(/(\S+)\s*$/, '<em>$1</em>');
  // Big captions look cleaner without commas, full stops and quotes at the ends of words.
  const bare = (word) => word.replace(/^[“‘"'(\[]+|[”’"')\],.;:]+$/g, '') || word;
  const COLOURS = ['#ffe14d', '#5dffa0', '#6fe3ff'];
  const PARTY = ['#ffe14d', '#ff4fa3', '#5b3df5', '#21c97a', '#29b6ff', '#ff8a3d'];
  const STICKERS = { hook: '🤔', find: '👇', course: '📚', outline: '📋', teach: '💡', answer: '🧠', best: '🎉', close: '🚀' };
  const instant = (el, top) => el.scrollTo({ top, behavior: 'instant' });

  const CSS = `
    :host { all: initial; position: fixed; inset: 0; width: 100vw; height: 100vh; margin: 0; padding: 0; border: 0; background: none; overflow: hidden; pointer-events: none; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    .root { position: absolute; inset: 0; font-family: Inter, sans-serif; color: #14103d; -webkit-font-smoothing: antialiased; }
    .board { position: absolute; inset: 0; padding: 44px 56px 158px; display: flex; visibility: hidden;
      background: radial-gradient(60% 70% at 0% 0%, #a6e9ff 0, transparent 70%), radial-gradient(60% 70% at 100% 0%, #ffb9e4 0, transparent 70%),
        radial-gradient(70% 80% at 100% 100%, #b9f5e0 0, transparent 70%), radial-gradient(70% 70% at 0% 100%, #cdb8ff 0, transparent 70%) #ece4ff; background-size: 150% 150%; }
    .board.veil { background: rgba(20, 16, 61, .62); align-items: center; justify-content: center; }
    .panel { background: rgba(255,255,255,.86); border: 2px solid #fff; border-radius: 28px; box-shadow: 0 24px 60px rgba(35,20,90,.16); }
    h1, h2 { font-family: 'Space Grotesk', Inter, sans-serif; letter-spacing: -.02em; line-height: 1.12; font-weight: 700; text-wrap: balance; }
    .where { font-size: 18px; font-weight: 600; color: #4b3fa3; line-height: 1.35; }
    .cover { width: 100%; aspect-ratio: 16/9; object-fit: cover; border-radius: 22px; border: 6px solid #fff; box-shadow: 0 18px 44px rgba(35,20,90,.18); display: block; }

    .ask { width: 860px; padding: 44px 52px; }
    .ask h1 { font-size: 46px; }

    .points li, .choices li { border: 4px solid #fff; } .points .live { border-color: #5b3df5; background: #fff; }
    .teach { gap: 48px; align-items: center; }
    .teach .side { width: 400px; flex: none; display: grid; gap: 20px; }
    .teach h2 { font-size: 40px; }
    .points { flex: 1; display: grid; gap: 18px; list-style: none; }
    .points li { display: flex; gap: 20px; align-items: center; padding: 22px 28px; font-size: 27px; line-height: 1.28; font-weight: 600; }
    .points b { font: 700 40px/1 'Space Grotesk', Inter, sans-serif; color: #5b3df5; width: 30px; flex: none; }

    .quiz, .modules { flex-direction: column; justify-content: center; gap: 26px; }
    .quiz h2 { font-size: 34px; max-width: 1080px; }
    .choices { display: grid; gap: 14px; list-style: none; }
    .choices li { position: relative; display: flex; align-items: center; gap: 22px; padding: 19px 26px; font-size: 26px; line-height: 1.25; font-weight: 600; }
    .choices b { flex: none; width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; font-size: 22px; background: #14103d; color: #fff; }
    .choices .good { position: absolute; inset: -2px; border-radius: 28px; background: #0c7a4d; color: #fff; display: flex; align-items: center; gap: 22px; padding: 19px 26px; }
    .choices .good b { background: #fff; color: #0c7a4d; }

    .modules h2 { font-size: 38px; }
    .modules ol { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 12px 18px; }
    .modules li { padding: 14px 22px; border-radius: 18px; font-size: 20px; line-height: 1.3; font-weight: 600; }

    .close { gap: 52px; align-items: center; }
    .close .side { width: 500px; flex: none; }
    .close .text { flex: 1; display: grid; gap: 22px; }
    .close h2 { font-size: 40px; }
    .close ul { list-style: none; display: grid; gap: 9px; font-size: 23px; font-weight: 600; line-height: 1.35; }
    .link { justify-self: start; background: #14103d; color: #fff; border-radius: 999px; padding: 18px 38px; font: 700 40px/1.1 'Space Grotesk', Inter, sans-serif; }

    .ring { position: absolute; border: 5px solid #5b3df5; border-radius: 26px; box-shadow: 0 0 0 6px rgba(255,255,255,.75), 0 16px 50px rgba(91,61,245,.45); }
    .cursor { position: absolute; left: 0; top: 0; width: 38px; height: 38px; filter: drop-shadow(0 3px 5px rgba(0,0,0,.35)); }
    .touch .cursor { width: 54px; height: 54px; margin: -27px 0 0 -27px; border-radius: 50%; background: rgba(20,16,61,.38); border: 3px solid #fff; }
    .touch .cursor svg { display: none; }
    .ripple { position: absolute; width: 90px; height: 90px; margin: -45px 0 0 -45px; border-radius: 50%; border: 5px solid #5b3df5; }

    .caption { position: absolute; left: 50%; bottom: 22px; width: max-content; white-space: nowrap; font: 400 96px/1.2 Anton, Impact, sans-serif; text-transform: uppercase; letter-spacing: .015em; word-spacing: .14em;
      color: #fff; -webkit-text-stroke: .17em #0b0824; paint-order: stroke fill; filter: drop-shadow(0 6px 0 rgba(11,8,36,.55)); }
    .count { position: absolute; left: 50%; bottom: 22px; width: 124px; height: 124px; margin-left: -62px; border-radius: 50%; display: grid; place-items: center; background: #ff2f7e; border: 8px solid #fff;
      box-shadow: 0 10px 30px rgba(35,20,90,.4); color: #fff; font: 400 74px/1 Anton, Impact, sans-serif; }
    .sticker { position: absolute; right: 44px; bottom: 26px; font-size: 96px; line-height: 1.1; filter: drop-shadow(0 6px 8px rgba(20,16,61,.3)); }
    .bar { position: absolute; left: 0; top: 0; height: 8px; width: 100%; transform-origin: 0 0; background: #ffd21f; }
    .swipe { position: absolute; top: -10%; left: -50%; width: 200%; height: 120%; display: grid; place-items: center; background: linear-gradient(100deg, #5b3df5, #a3157f);
      box-shadow: 50px 0 #ffd21f, 100px 0 #ff2f7e, -50px 0 #ffd21f, -100px 0 #ff2f7e; }
    .swipe p { transform: skewX(12deg) rotate(-4deg); font: 400 150px/1.1 Anton, Impact, sans-serif; text-transform: uppercase; color: #fff; -webkit-text-stroke: .1em #0b0824; paint-order: stroke fill; }
    canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
    em { font-style: normal; color: #ffd21f; }

    .headline { display: none; }
    .caption span { display: inline-block; }
    /* Phone shape: 432 x 768. A title strip stays on top for the whole video. The lowest fifth stays clear for the buttons and title that Shorts draws there. */
    .tall .board { flex-direction: column; justify-content: center; align-items: stretch; gap: 16px; padding: 142px 20px 262px; }
    .tall .headline { position: absolute; inset: 0 0 auto; height: 124px; padding: 12px 22px; background: #000; color: #fff; display: grid; place-items: center; text-align: center; }
    .tall .headline p { font: 400 44px/1.13 Anton, Impact, sans-serif; text-transform: uppercase; letter-spacing: .01em; max-height: 100px; width: 100%; text-wrap: balance; }
    .tall .board.veil { align-items: center; }
    .tall .panel { border-radius: 20px; }
    .tall .cover { border-width: 4px; border-radius: 18px; }
    .tall .where { font-size: 14px; }
    .tall .ask { width: 100%; padding: 26px 24px; } .tall .ask h1 { font-size: 28px; }
    .tall .teach .side { width: 100%; gap: 10px; } .tall .teach .cover { display: none; } .tall .teach h2 { display: none; }
    .tall .points { flex: none; gap: 11px; } .tall .points li { font-size: 20px; padding: 16px 18px; gap: 14px; } .tall .points b { font-size: 26px; width: 18px; }
    .tall .quiz h2 { font-size: 21px; } .tall .choices { gap: 10px; }
    .tall .choices li, .tall .choices .good { font-size: 17px; padding: 13px 15px; gap: 13px; } .tall .choices b { width: 34px; height: 34px; font-size: 17px; } .tall .choices .good { border-radius: 20px; }
    .tall .modules h2 { font-size: 25px; } .tall .modules ol { grid-template-columns: 1fr; gap: 7px; } .tall .modules li { font-size: 14px; padding: 9px 14px; border-radius: 12px; }
    .tall .close .side { width: 100%; } .tall .close .cover { width: 66%; } .tall .close .text { flex: none; gap: 14px; } .tall .close h2 { font-size: 27px; } .tall .close ul { font-size: 18px; gap: 6px; }
    .tall .close .where { font-size: 17px; }
    .tall .link { font-size: 28px; padding: 14px 26px; }
    .tall .caption { bottom: 158px; font-size: 80px; }
    .tall .count { bottom: 156px; width: 104px; height: 104px; margin-left: -52px; font-size: 60px; }
    .tall .sticker { right: auto; left: 0; width: 100%; text-align: center; bottom: 34px; font-size: 88px; }
    .tall .bar { top: 124px; height: 6px; } .tall .swipe p { font-size: 76px; }

    /* Thumbnail, wide only */
    .thumb { padding: 0; background: radial-gradient(60% 90% at 78% 50%, #7a5cff 0, #2a1a8a 60%, #14103d 100%); }
    .thumb img { position: absolute; height: auto; max-width: none; filter: saturate(1.2) contrast(1.06); }
    .thumb i, .thumb u { position: absolute; inset: 0; background: #ffd21f; clip-path: polygon(0 0, 61.5% 0, 49.5% 100%, 0 100%); }
    .thumb u { background: radial-gradient(80% 80% at 0% 100%, #c0168f 0, transparent 70%), #14103d; clip-path: polygon(0 0, 60% 0, 48% 100%, 0 100%); }
    .thumb .text { position: absolute; left: 44px; top: 0; bottom: 0; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 24px; }
    .thumb h1 { font: 400 150px/1.1 Anton, Impact, sans-serif; text-transform: uppercase; white-space: nowrap; color: #fff; text-shadow: 0 7px 0 #0008; }
    .thumb .hot { color: #14103d; background: #ffd21f; padding: 4px 24px 8px; border-radius: 14px; rotate: -3deg; text-shadow: none; box-shadow: 0 10px 0 #0007; }
    .thumb .link { font-size: 30px; padding: 12px 24px; margin-top: 14px; background: #fff; color: #14103d; white-space: nowrap; }
    .thumb .face { position: absolute; right: 26px; top: 20px; font-size: 150px; line-height: 1.15; rotate: 8deg; filter: drop-shadow(0 8px 10px #0009); }
    .thumb .big { position: absolute; right: 50px; top: 50%; translate: 0 -50%; font-size: 400px; line-height: 1.2; filter: drop-shadow(0 18px 24px #000a); }
    /* A cover with its own photo: a face that fills the picture, and the words beside it (wide) or above it (tall). */
    .photo { z-index: 5; overflow: hidden; background: #1c0a38; }
    .photo img { inset: 0; width: 100%; height: 100%; object-fit: cover; filter: saturate(1.12) contrast(1.05); }
    .photo b { position: absolute; inset: 0; background: linear-gradient(90deg, #14062ef2 0, #14062ecc 34%, transparent 56%); }
    .photo .text { left: 36px; gap: 10px; }
    .photo h1 { line-height: 1.06; -webkit-text-stroke: .09em #0b0218; paint-order: stroke fill; text-shadow: 0 .05em 0 #0b0218; }
    .photo .hot { color: #fff; background: #f3123f; padding: 6px 22px 10px; margin-top: 12px; border: 5px solid #fff; -webkit-text-stroke: 0; box-shadow: 0 10px 0 #0b0218aa; }
    .photo .link { font-size: 30px; }
    .tall .photo { padding: 0; }
    .tall .photo img { top: 92px; }
    .tall .photo b { background: linear-gradient(180deg, #1c0a38 92px, #1c0a38cc 150px, transparent 290px); }
    .tall .photo .text { left: 16px; right: 16px; top: 104px; bottom: auto; align-items: center; gap: 4px; }
    .tall .photo .hot { padding: 2px 14px 5px; margin-top: 2px; border-width: 3px; }
    .tall .photo .link { display: none; }`;

  // Where the person starts in each course picture (0 = left edge, 1 = right edge). The
  // thumbnail crops there, which also hides the title that is part of the picture.
  const FACE = { 'ai-automation-and-agents': 0.57, 'ai-content-and-storytelling': 0.65, 'ai-music-business': 0.67, 'ai-software-and-saas': 0.4, 'book-writing-and-publishing': 0.62,
    'data-analytics-and-research': 0.655, 'digital-marketing-and-advertising': 0.55, 'graphic-design-and-branding': 0.67, 'online-teaching-and-course-creation': 0.6, 'seo-and-ai-search': 0.66,
    'social-media-management': 0.64, 'virtual-assistance': 0.655, 'youtube-channel-business': 0.6 };
  const WIDE = 580;
  const OPENER = 1.5; // seconds that the photo cover stays on screen
  const crop = (id) => {
    const face = FACE[id] ?? 0.58, wide = Math.max(1400, 590 / (1 - face)), high = wide * 9 / 16;
    return `width:${wide}px;left:${690 - face * wide}px;top:${(720 - high) * 0.45}px`;
  };

  const stage = {
    async load(show) {
      this.show = show;
      const { lesson, course, format } = show;
      const mark = (name) => show.lines.find((line) => line.mark === name)?.start;
      const starts = show.at;
      const puzzle = lesson.challenge;
      this.at = starts;

      const cover = course.cover ? `<img class="cover" src="${esc(course.cover)}" alt="">` : '';
      const reveal = (time, html, tag = 'div', cls = '') => `<${tag} class="${cls}" data-at="${time}">${html}</${tag}>`;
      const modules = course.moduleTitles.map((title) => title.replace(/^Module \d+:\s*/i, ''));
      const most = format === 'tall' ? 9 : 12;
      const place = `${esc(course.short)}<br>Module ${lesson.module}`;

      const host = document.createElement('div');
      host.id = 'ddei-course-studio';
      host.popover = 'manual';
      const shadow = host.attachShadow({ mode: 'open' });
      shadow.innerHTML = `<style>${CSS}</style><div class="root ${format} ${format === 'tall' ? 'touch' : ''}">
        <div class="ring"></div><div class="ripple"></div>
        <div class="cursor"><svg viewBox="0 0 24 24" width="38" height="38"><path d="M4 2l16 11.5-7.2 1.1L9 21.5z" fill="#14103d" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></div>
        <section class="board veil" data-board="hook"><div class="panel ask" data-at="-1"><h1 data-fit="300">${esc(puzzle.question)}</h1></div></section>
        <section class="board modules" data-board="outline"><h2>What is inside</h2><ol>${modules.slice(0, most).map((title, i) => reveal(starts.outline + 0.2 + i * 0.12, `${i + 1}. ${esc(title)}`, 'li', 'panel')).join('')}</ol>${modules.length > most ? `<p class="where">and ${modules.length - most} more</p>` : ''}</section>
        <section class="board teach" data-board="teach"><div class="side">${cover}<p class="where">${place}</p><h2>${esc(lesson.title)}</h2></div>
          <ol class="points">${lesson.takeaways.map((text, i) => reveal(i ? mark(`point${i}`) ?? starts.teach : starts.teach + 0.3, `<b>${i + 1}</b><span>${esc(text)}</span>`, 'li', 'panel')).join('')}</ol></section>
        <section class="board quiz" data-board="answer"><h2>${esc(puzzle.question)}</h2>
          <ol class="choices">${puzzle.choices.map((text, i) => { const row = (sign) => `<b>${sign}</b><span>${esc(text)}</span>`;
            return reveal(mark(`choice${i}`) ?? 0, row('ABCDEF'[i]) + (i === puzzle.best ? `<div class="good" data-best>${row('✓')}</div>` : ''), 'li', `panel${i === puzzle.best ? '' : ' other'}`); }).join('')}</ol></section>
        <section class="board close" data-board="close"><div class="side">${cover || `<p class="where">Destiny Skills Bridge</p><h2>${esc(course.short)}</h2>`}</div>
          <div class="text">${cover ? `<h2>${esc(course.short)}</h2>` : ''}<ul>${show.gains.map((text, i) => reveal(starts.close + 0.5 + i * 1.4, esc(text), 'li')).join('')}</ul>${reveal(mark('link'), 'ddei.online', 'div', 'link')}${show.presentedBy ? reveal(mark('credit'), `Presented by ${esc(show.presentedBy)}`, 'p', 'where') : ''}</div></section>
        ${show.photo ? `<section class="board thumb photo" data-board="thumb"><img src="${show.photo}" alt=""><b></b><div class="text">${(format === 'tall' ? [show.hook.top] : show.hook.top.split(' ').length === 2 ? show.hook.top.split(' ') : [show.hook.top]).map((words) => `<h1 data-wide="${format === 'tall' ? 396 : 560}">${esc(words)}</h1>`).join('')}${show.hook.bottom ? `<h1 class="hot" data-wide="${format === 'tall' ? 366 : 540}">${esc(show.hook.bottom)}</h1>` : ''}<div class="link">ddei.online</div></div></section>`
          : `<section class="board thumb" data-board="thumb">${cover ? `<img src="${esc(course.cover)}" alt="" style="${crop(course.id)}">` : `<div class="big">${show.hook.emoji}</div>`}<i></i><u></u><div class="text"><h1 data-wide="${WIDE}">${esc(show.hook.top)}</h1>${show.hook.bottom ? `<h1 class="hot" data-wide="${WIDE}">${esc(show.hook.bottom)}</h1>` : ''}<div class="link">${esc(course.short)}</div></div>${cover ? `<div class="face">${show.hook.emoji}</div>` : ''}</section>`}
        <canvas></canvas><div class="sticker"></div><div class="swipe"><p></p></div>
        <div class="headline"><p data-fit="100">${show.promo ? lit(lesson.title) : `${esc(show.hook.top)} <em>${esc(show.hook.bottom)}</em>`}</p></div><div class="bar"></div><div class="count"></div><div class="caption"></div></div>`;
      document.body.append(host);
      host.showPopover();
      const $ = (selector) => shadow.querySelector(selector);
      this.host = host;
      this.parts = { ring: $('.ring'), ripple: $('.ripple'), cursor: $('.cursor'), caption: $('.caption'), count: $('.count'), sticker: $('.sticker'), bar: $('.bar'), swipe: $('.swipe'), canvas: $('canvas') };
      this.points = [...shadow.querySelectorAll('.points li')];
      this.parts.canvas.width = window.innerWidth * 1.5;
      this.parts.canvas.height = window.innerHeight * 1.5;
      this.boards = [...shadow.querySelectorAll('.board')].map((el) => ({ el, name: el.dataset.board, reveals: [...el.querySelectorAll('[data-at]')].map((item) => ({ el: item, at: Number(item.dataset.at) })) }));
      this.opener = $('.photo');
      this.good = $('[data-best]');
      this.others = [...shadow.querySelectorAll('.choices .other')];

      await Promise.all([...shadow.querySelectorAll('img')].map((img) => img.decode().catch(() => img.remove())));
      for (const el of shadow.querySelectorAll('[data-fit]')) this.shrink(el, Number(el.dataset.fit));
      const pill = $('.thumb .link');
      pill.style.fontSize = `${Math.min(34, (30 * 520) / pill.scrollWidth)}px`;
      // Each thumbnail line is as large as its width allows.
      for (const el of shadow.querySelectorAll('[data-wide]')) {
        el.style.fontSize = '100px';
        el.style.fontSize = `${Math.min(190, (100 * Number(el.dataset.wide)) / el.scrollWidth)}px`;
      }
      for (const board of this.boards) if (board.name !== 'thumb') this.fitBoard(board.el);
    },

    // Long text gets smaller until it fits.
    shrink(el, height) {
      let size = parseFloat(getComputedStyle(el).fontSize);
      while (size > 16 && (el.scrollHeight > height || el.scrollWidth > el.clientWidth + 1)) el.style.fontSize = `${size -= 1}px`;
    },
    fitBoard(board) {
      const style = getComputedStyle(board);
      const room = board.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      const content = () => { const boxes = [...board.children].map((el) => el.getBoundingClientRect()); return Math.max(...boxes.map((b) => b.bottom)) - Math.min(...boxes.map((b) => b.top)); };
      let scale = 1;
      while (content() > room && scale > 0.6) { scale -= 0.04; for (const child of board.children) child.style.zoom = scale; }
    },

    // Finds the course on the real page and works out where to scroll and click.
    measure() {
      const { course, format } = this.show;
      const height = window.innerHeight;
      let tile = document.querySelector(`#master2027HeroList a[href="/course/${course.id}"]`);
      this.dialogPath = Boolean(tile);
      if (!tile) {
        document.querySelector('button[onclick="showEveryCourse()"]')?.click();
        document.activeElement?.blur();
        tile = document.querySelector(`[data-course-id="${course.id}"]`);
      }
      if (!tile) return null;
      instant(window, 0);
      this.tile = tile;
      const box = tile.getBoundingClientRect();
      const middle = format === 'tall' ? 0.47 : 0.5;
      const top = Math.min(box.top + window.scrollY, box.top + window.scrollY + box.height / 2 - height * middle + (box.height > height * 0.6 ? 60 : 0));
      const scroll = Math.max(0, Math.min(top, document.documentElement.scrollHeight - height));
      instant(window, scroll);
      const seen = tile.getBoundingClientRect();
      const plan = { scroll: window.scrollY, box: [seen.x, seen.y, seen.width, seen.height], dialog: 0 };
      if (this.dialogPath) {
        tile.click();
        const inner = document.querySelector('#master2027Dialog .overflow-y-auto');
        plan.dialog = inner.scrollHeight - inner.clientHeight;
        document.getElementById('master2027Dialog').close();
      }
      instant(window, 0);
      this.plan = plan;
      return plan;
    },

    state(t) {
      const { at, plan, show } = this;
      const board = t < at.find ? 'hook'
        : t >= at.close ? 'close' : t >= at.answer ? 'answer' : t >= at.teach ? 'teach'
          : t >= at.outline && !this.dialogPath ? 'outline' : '';
      const [x, y, w, h] = plan.box;
      const move = easeInOut(part(t, at.open - 1.6, 2.4));
      const target = [x + w * 0.5, y + Math.min(h * 0.62, window.innerHeight * 0.55 - y)];
      const caption = show.captions.findIndex((item) => t >= item.start && t < item.end + 0.18);
      const live = !board || board === 'hook';
      const open = this.dialogPath && t >= at.click;
      const swipe = show.swipes.findIndex((item) => Math.abs(t - item.at) < 0.45);
      const count = show.countdown.findLastIndex((start) => t >= start && t < start + 0.8);
      const scene = ['close', 'best', 'answer', 'teach', 'outline', 'course', 'find', 'hook'].find((name) => t >= at[name]) || 'hook';
      const party = [at.best, at.link].find((start) => t >= start && t < start + 2.6);
      const beat = Math.floor(t * 15) / 15; // gentle movement needs fewer pictures
      return {
        beat,
        scene,
        enter: round(part(t, scene === 'hook' ? -1 : at[scene], 0.4)),
        swipe,
        slide: swipe < 0 ? 0 : round((t - show.swipes[swipe].at) / 0.45, 3),
        count,
        tick: count < 0 ? 0 : round(part(t, show.countdown[count], 0.8)),
        party: party === undefined ? -1 : round(t - party),
        live: board === 'teach' ? this.boards.find((b) => b.name === 'teach').reveals.findLastIndex((r) => t >= r.at) : -1,
        // TikTok and Shorts show the first frame as the cover, so a video with its own photo opens on it.
        cover: show.photo ? round(part(t, OPENER, 0.35)) : 1,
        punch: round(part(t, show.photo ? OPENER : 0, 0.5)),
        board,
        scroll: live ? round(mix(0, plan.scroll, easeInOut(part(t, at.find + 0.5, at.open - at.find - 1.1))) * devicePixelRatio, 0) / devicePixelRatio : null,
        open,
        fade: open ? round(part(t, at.click, 0.4)) : 1,
        inner: open && !board ? round(plan.dialog * glide(part(t, at.course + 1.6, at.end - at.course - 2.4)) * devicePixelRatio, 0) / devicePixelRatio : 0,
        ring: board ? 0 : round(part(t, at.open - 0.5, 0.3) * (this.dialogPath ? 1 - part(t, at.click, 0.2) : 1)),
        cursor: board || t < at.open - 1.6 || t > at.click + 0.7 ? null
          : [round(mix(window.innerWidth * 0.86, target[0], move), 1), round(mix(window.innerHeight * 1.02, target[1], move), 1)],
        ripple: !board && t >= at.click && t < at.click + 0.5 ? round(part(t, at.click, 0.5)) : null,
        best: board === 'answer' ? round(part(t, at.best, 0.45)) : 0,
        reveals: board ? this.boards.find((b) => b.name === board).reveals.map((r) => round(part(t, r.at, 0.45))) : [],
        caption,
        word: caption < 0 ? -1 : show.captions[caption].words.findLastIndex(([, start]) => t >= start - 0.04),
        pop: caption < 0 ? 0 : round(part(t, show.captions[caption].start, 0.18)),
      };
    },

    // For each frame, whether it differs from the one before.
    changes(fps, count) {
      let last = '';
      return Array.from({ length: count }, (_, i) => { const key = JSON.stringify(this.state(i / fps)); const changed = key !== last; last = key; return changed; });
    },

    async draw(t) {
      this.apply(this.state(t));
      // On a slow connection a picture in the course window can arrive late. Wait for it.
      const late = [...document.querySelectorAll('#master2027Dialog[open] img')].filter((img) => !img.complete);
      if (late.length) await Promise.race([Promise.all(late.map((img) => { img.loading = 'eager'; return img.decode().catch(() => {}); })), new Promise((done) => setTimeout(done, 15000))]);
    },

    apply(s) {
      const { ring, ripple, cursor, caption } = this.parts;
      const dialog = document.getElementById('master2027Dialog');
      if (this.dialogPath && s.open !== dialog.open) {
        if (s.open) this.tile.click(); else dialog.close();
        // The newest layer is on top, so put this one back above the dialog.
        this.host.hidePopover();
        this.host.showPopover();
        document.activeElement?.blur();
      }
      if (s.scroll !== null) instant(window, s.scroll);
      if (s.open) {
        dialog.style.opacity = Math.min(1, s.fade * 3);
        dialog.style.transform = s.fade < 1 ? `scale(${mix(0.7, 1, spring(s.fade))})` : 'none';
        instant(dialog.querySelector('.overflow-y-auto'), s.inner);
      }
      const [x, y, w, h] = this.plan.box;
      Object.assign(ring.style, { opacity: s.ring, left: `${x - 7}px`, top: `${y - 7}px`, width: `${w + 14}px`, height: `${h + 14}px` });
      cursor.style.opacity = s.cursor ? 1 : 0;
      if (s.cursor) { cursor.style.transform = `translate(${s.cursor[0]}px, ${s.cursor[1]}px)`; ripple.style.left = `${s.cursor[0]}px`; ripple.style.top = `${s.cursor[1]}px`; }
      ripple.style.opacity = s.ripple === null ? 0 : 1 - s.ripple;
      ripple.style.transform = `scale(${0.3 + (s.ripple || 0)})`;
      for (const board of this.boards) {
        const on = board.name === s.board;
        board.el.style.visibility = on ? 'visible' : 'hidden';
        if (on) board.reveals.forEach((item, i) => { item.el.style.opacity = Math.min(1, s.reveals[i] * 3); item.el.style.transform = `translateX(${(1 - spring(s.reveals[i])) * -60}px) scale(${mix(0.8, 1, spring(s.reveals[i]))})`; });
        if (on && board.name !== 'hook') board.el.style.backgroundPosition = `${50 + 50 * Math.sin(s.beat * 0.7)}% ${50 + 50 * Math.cos(s.beat * 0.55)}%`;
        if (on && board.name === 'hook') board.reveals[0].el.style.transform = `scale(${mix(1.25, 1, easeOut(s.punch))}) rotate(${round(Math.sin(s.beat * 2) * 1.2)}deg)`;
      }
      if (this.good) {
        this.good.style.opacity = Math.min(1, s.best * 4);
        if (s.board === 'answer' && s.best) this.good.parentElement.style.transform = `scale(${1 + 0.07 * Math.sin(Math.PI * s.best)})`;
      }
      if (this.opener) {
        this.opener.style.visibility = s.cover < 1 ? 'visible' : 'hidden';
        this.opener.style.transform = `translateY(${round(s.cover ** 2 * -101, 2)}%)`;
        this.opener.firstElementChild.style.transform = `scale(${round(1 + 0.05 * clamp(s.beat / OPENER), 4)})`;
      }
      this.points.forEach((el, i) => el.classList.toggle('live', i === s.live));
      this.decorate(s);
      if (s.board === 'answer') this.others.forEach((el) => { el.style.filter = `opacity(${1 - s.best * 0.55})`; });
      if (caption.dataset.shown !== String(s.caption)) {
        caption.dataset.shown = s.caption;
        caption.innerHTML = s.caption < 0 ? '' : this.show.captions[s.caption].words.map(([word]) => `<span>${bare(esc(word))}</span>`).join(' ');
        // As big as the screen allows.
        caption.style.fontSize = '';
        const room = window.innerWidth * (this.show.format === 'tall' ? 0.9 : 0.66);
        if (caption.offsetWidth > room) caption.style.fontSize = `${Math.floor(parseFloat(getComputedStyle(caption).fontSize) * room / caption.offsetWidth)}px`;
      }
      const colour = COLOURS[Math.max(0, s.caption) % COLOURS.length];
      [...caption.children].forEach((el, i) => { el.style.color = i === s.word ? colour : ''; el.style.transform = i === s.word ? 'translateY(-4%) scale(1.08)' : ''; });
      caption.style.transform = `translateX(-50%) rotate(${[-2, 1.5, 0][Math.max(0, s.caption) % 3]}deg) scale(${round(mix(0.55, 1, spring(s.pop)), 3)})`;
      caption.style.visibility = s.caption < 0 || s.count >= 0 ? 'hidden' : 'visible';
    },

    // The playful parts: progress bar, sticker, swipe, countdown and confetti.
    decorate(s) {
      const { count, sticker, bar, swipe, canvas } = this.parts;
      bar.style.transform = `scaleX(${round(s.beat / this.show.duration, 4)})`;
      sticker.textContent = STICKERS[s.scene];
      sticker.style.transform = `translateY(${round(Math.sin(s.beat * 4) * 7)}px) rotate(${round(Math.sin(s.beat * 2.6) * 9)}deg) scale(${round(spring(s.enter), 3)})`;
      sticker.style.visibility = 'visible';
      swipe.style.visibility = s.swipe < 0 ? 'hidden' : 'visible';
      if (s.swipe >= 0) {
        // Rushes in, almost stops while it covers the screen, and rushes out.
        const way = s.swipe % 2 ? 1 : -1;
        swipe.style.transform = `translateX(${round(way * Math.sign(s.slide) * Math.abs(s.slide) ** 2.4 * window.innerWidth * 2.2, 1)}px) skewX(-12deg)`;
        swipe.firstElementChild.textContent = this.show.swipes[s.swipe].label;
      }
      count.style.visibility = s.count < 0 ? 'hidden' : 'visible';
      if (s.count >= 0) { count.textContent = 3 - s.count; count.style.transform = `scale(${round(mix(0.4, 1, spring(clamp(s.tick * 3))) * (1 - 0.15 * s.tick), 3)})`; }
      const pen = canvas.getContext('2d');
      const { width, height } = canvas;
      pen.clearRect(0, 0, width, height);
      if (s.party < 0) return;
      const unit = Math.min(width, height) / 648;
      for (let i = 0; i < 130; i += 1) {
        const side = i % 2 ? 1 : -1; // two cannons, one on each side
        const speed = (500 + 900 * chance(i)) * unit;
        const angle = -Math.PI / 2 - side * (0.15 + 0.75 * chance(i + 500));
        const drag = (1 - Math.exp(-1.6 * s.party)) / 1.6;
        const x = width * (side > 0 ? 1.02 : -0.02) + Math.cos(angle) * speed * drag * (width / height > 1 ? 1.5 : 0.8);
        const y = height * 0.72 + Math.sin(angle) * speed * drag * 1.5 + 330 * unit * s.party ** 2;
        const size = (9 + 11 * chance(i + 900)) * unit;
        pen.save();
        pen.globalAlpha = clamp((2.6 - s.party) / 0.6);
        pen.translate(x, y);
        pen.rotate(chance(i + 77) * 6 + s.party * (3 + 6 * chance(i + 33)) * side);
        pen.fillStyle = PARTY[i % PARTY.length];
        pen.fillRect(-size / 2, -size / 4, size, (size / 2) * (0.35 + Math.abs(Math.cos(s.party * 7 + i))));
        pen.restore();
      }
    },

    thumbnail() {
      for (const board of this.boards) board.el.style.visibility = board.name === 'thumb' ? 'visible' : 'hidden';
      for (const name of ['caption', 'count', 'sticker', 'bar', 'swipe', 'canvas']) this.parts[name].style.visibility = 'hidden';
      this.parts.cursor.style.opacity = this.parts.ring.style.opacity = 0;
      if (this.opener) this.opener.style.transform = this.opener.firstElementChild.style.transform = 'none';
    },
  };
  window.ddeiStage = stage;
})();
