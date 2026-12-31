// Runs inside the recorded page. Everything on screen is worked out from the
// time `t` alone, so any frame can be drawn on its own and in any order.
(() => {
  const clamp = (value) => Math.min(1, Math.max(0, value));
  const part = (t, start, length) => clamp((t - start) / length);
  const easeOut = (x) => 1 - (1 - x) ** 3;
  const easeInOut = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);
  // Steady scrolling with a soft start and stop, so people can read along.
  const glide = (x) => { const e = 0.12; const v = 1 / (1 - e); if (x < e) return (v * x * x) / (2 * e); if (x > 1 - e) return 1 - (v * (1 - x) ** 2) / (2 * e); return v * (x - e / 2); };
  const mix = (a, b, x) => a + (b - a) * x;
  const round = (value, digits = 2) => Number(value.toFixed(digits));
  // Straight quotes become curly ones; the heading font draws a straight opening quote like a closing one.
  const curl = (text) => String(text).replace(/(^|[\s(\[])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[“])'/g, '$1‘').replace(/'/g, '’');
  const esc = (text) => curl(text).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const instant = (el, top) => el.scrollTo({ top, behavior: 'instant' });

  const CSS = `
    :host { all: initial; position: fixed; inset: 0; width: 100vw; height: 100vh; margin: 0; padding: 0; border: 0; background: none; overflow: hidden; pointer-events: none; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    .root { position: absolute; inset: 0; font-family: Inter, sans-serif; color: #14103d; -webkit-font-smoothing: antialiased; }
    .board { position: absolute; inset: 0; padding: 44px 56px 132px; display: flex; visibility: hidden;
      background: radial-gradient(60% 70% at 0% 0%, #a6e9ff 0, transparent 70%), radial-gradient(60% 70% at 100% 0%, #ffb9e4 0, transparent 70%),
        radial-gradient(70% 80% at 100% 100%, #b9f5e0 0, transparent 70%), radial-gradient(70% 70% at 0% 100%, #cdb8ff 0, transparent 70%), #ece4ff; }
    .board.veil { background: rgba(20, 16, 61, .62); align-items: center; justify-content: center; }
    .panel { background: rgba(255,255,255,.86); border: 2px solid #fff; border-radius: 28px; box-shadow: 0 24px 60px rgba(35,20,90,.16); }
    h1, h2 { font-family: 'Space Grotesk', Inter, sans-serif; letter-spacing: -.02em; line-height: 1.12; font-weight: 700; text-wrap: balance; }
    .where { font-size: 18px; font-weight: 600; color: #4b3fa3; line-height: 1.35; }
    .cover { width: 100%; aspect-ratio: 16/9; object-fit: cover; border-radius: 22px; border: 6px solid #fff; box-shadow: 0 18px 44px rgba(35,20,90,.18); display: block; }

    .ask { width: 860px; padding: 44px 52px; }
    .ask h1 { font-size: 46px; }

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

    .caption { position: absolute; left: 50%; bottom: 30px; max-width: 1100px; width: max-content; padding: 10px 26px 12px; border-radius: 18px;
      background: #14103d; color: #fff; font-size: 42px; line-height: 1.15; font-weight: 800; word-spacing: .1em; text-align: center; text-wrap: balance; }

    .headline { display: none; }
    .caption span { display: inline-block; } .caption .now { color: #ffd84d; }
    /* Phone shape: 432 x 768. A title strip stays on top for the whole video. The lowest fifth stays clear for the buttons and title that Shorts draws there. */
    .tall .board { flex-direction: column; justify-content: center; align-items: stretch; gap: 16px; padding: 142px 20px 236px; }
    .tall .headline { position: absolute; inset: 0 0 auto; height: 124px; padding: 12px 22px; background: #000; color: #fff; display: grid; place-items: center; text-align: center; }
    .tall .headline p { font: 700 38px/1.14 'Space Grotesk', Inter, sans-serif; letter-spacing: -.01em; max-height: 100px; width: 100%; text-wrap: balance; }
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
    .tall .caption { bottom: 164px; max-width: 412px; font-size: 33px; padding: 8px 18px 10px; border-radius: 15px; }

    /* Thumbnail, wide only */
    .thumb { align-items: center; gap: 40px; padding: 48px; color: #fff; background: radial-gradient(70% 90% at 100% 0%, #5b3df5 0, transparent 70%), radial-gradient(60% 80% at 0% 100%, #a3157f 0, transparent 70%), #14103d; }
    .thumb h1 { font-size: 92px; line-height: 1.02; } .thumb .text { flex: 1; display: grid; gap: 26px; } .thumb .side { width: 520px; flex: none; }
    .thumb .link { font-size: 36px; padding: 14px 30px; background: #fff; color: #14103d; }`;

  const stage = {
    async load(show) {
      this.show = show;
      const { lesson, course, format } = show;
      const mark = (name) => show.lines.find((line) => line.mark === name)?.start;
      const scene = (name) => show.lines.filter((line) => line.scene === name);
      const starts = Object.fromEntries(['hook', 'find', 'course', 'outline', 'teach', 'answer', 'close'].map((name) => [name, scene(name).length ? scene(name)[0].start - 0.35 : Infinity]));
      starts.end = Math.min(starts.teach, starts.close); // when the course window has been read
      const puzzle = lesson.challenge;
      this.at = { ...starts, open: mark('open'), click: mark('open') + 1.1, best: mark('best') };

      const cover = course.cover ? `<img class="cover" src="${esc(course.cover)}" alt="">` : '';
      const reveal = (time, html, tag = 'div', cls = '') => `<${tag} class="${cls}" data-at="${time}">${html}</${tag}>`;
      const modules = course.moduleTitles.map((title) => title.replace(/^Module \d+:\s*/i, ''));
      const most = format === 'tall' ? 9 : 12;
      const place = `${esc(course.short)}<br>Module ${lesson.module}`;
      const gains = course.is2027
        ? ['A worked example in every lesson', 'Step-by-step instructions and a task', 'An AI guide that gives you feedback', 'A final project and a certificate']
        : [`${course.lessonCount} lessons at your own pace`, 'A quiz in every module', ...(course.certified ? ['A certificate'] : [])];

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
          <div class="text">${cover ? `<h2>${esc(course.short)}</h2>` : ''}<ul>${gains.map((text, i) => reveal(starts.close + 0.5 + i * 1.4, esc(text), 'li')).join('')}</ul>${reveal(mark('link'), 'ddei.online', 'div', 'link')}${show.presentedBy ? reveal(mark('credit'), `Presented by ${esc(show.presentedBy)}`, 'p', 'where') : ''}</div></section>
        <section class="board thumb" data-board="thumb"><div class="text"><h1 data-fit="430">${esc(lesson.title)}</h1><div class="link">ddei.online</div></div>${cover ? `<div class="side">${cover}</div>` : ''}</section>
        <div class="headline"><p data-fit="100">${esc(lesson.title)}</p></div><div class="caption"></div></div>`;
      document.body.append(host);
      host.showPopover();
      const $ = (selector) => shadow.querySelector(selector);
      this.host = host;
      this.parts = { ring: $('.ring'), ripple: $('.ripple'), cursor: $('.cursor'), caption: $('.caption') };
      this.boards = [...shadow.querySelectorAll('.board')].map((el) => ({ el, name: el.dataset.board, reveals: [...el.querySelectorAll('[data-at]')].map((item) => ({ el: item, at: Number(item.dataset.at) })) }));
      this.good = $('[data-best]');
      this.others = [...shadow.querySelectorAll('.choices .other')];

      await Promise.all([...shadow.querySelectorAll('img')].map((img) => img.decode().catch(() => img.remove())));
      for (const el of shadow.querySelectorAll('[data-fit]')) this.shrink(el, Number(el.dataset.fit));
      for (const board of this.boards) this.fitBoard(board.el);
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
      return {
        board,
        scroll: live ? round(mix(0, plan.scroll, easeInOut(part(t, at.find + 0.5, at.open - at.find - 1.1))) * devicePixelRatio, 0) / devicePixelRatio : null,
        open,
        fade: open ? round(easeOut(part(t, at.click, 0.35))) : 1,
        inner: open && !board ? round(plan.dialog * glide(part(t, at.course + 1.6, at.end - at.course - 2.4)) * devicePixelRatio, 0) / devicePixelRatio : 0,
        ring: board ? 0 : round(part(t, at.open - 0.5, 0.3) * (this.dialogPath ? 1 - part(t, at.click, 0.2) : 1)),
        cursor: board || t < at.open - 1.6 || t > at.click + 0.7 ? null
          : [round(mix(window.innerWidth * 0.86, target[0], move), 1), round(mix(window.innerHeight * 1.02, target[1], move), 1)],
        ripple: !board && t >= at.click && t < at.click + 0.5 ? round(part(t, at.click, 0.5)) : null,
        best: board === 'answer' ? round(easeOut(part(t, at.best + 0.9, 0.4))) : 0,
        reveals: board ? this.boards.find((b) => b.name === board).reveals.map((r) => round(easeOut(part(t, r.at, 0.45)))) : [],
        caption,
        word: caption < 0 ? -1 : show.captions[caption].words.findLastIndex(([, start]) => t >= start - 0.04),
        pop: caption < 0 ? 0 : round(easeOut(part(t, show.captions[caption].start, 0.14))),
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
        dialog.style.opacity = s.fade;
        dialog.style.transform = `translateY(${(1 - s.fade) * 24}px)`;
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
        if (on) board.reveals.forEach((item, i) => { item.el.style.opacity = s.reveals[i]; item.el.style.transform = `translateY(${(1 - s.reveals[i]) * 16}px)`; });
      }
      if (this.good) this.good.style.opacity = s.best;
      if (s.board === 'answer') this.others.forEach((el) => { el.style.filter = `opacity(${1 - s.best * 0.55})`; });
      if (caption.dataset.shown !== String(s.caption)) {
        caption.dataset.shown = s.caption;
        caption.innerHTML = s.caption < 0 ? '' : this.show.captions[s.caption].words.map(([word]) => `<span>${esc(word)}</span>`).join(' ');
      }
      [...caption.children].forEach((el, i) => { el.className = i === s.word ? 'now' : ''; });
      caption.style.transform = `translateX(-50%) scale(${round(mix(0.86, 1, s.pop), 3)})`;
      caption.style.visibility = s.caption < 0 ? 'hidden' : 'visible';
    },

    thumbnail() {
      for (const board of this.boards) board.el.style.visibility = board.name === 'thumb' ? 'visible' : 'hidden';
      this.parts.caption.style.visibility = 'hidden';
      this.parts.cursor.style.opacity = this.parts.ring.style.opacity = 0;
    },
  };
  window.ddeiStage = stage;
})();
