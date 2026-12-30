/* Applications and the DDEI Guide, shared by the homepage, the affiliate page and
   "My applications": the receipt after someone applies, progress tracking, the AI
   guide chat, and tips on an answer before it is sent. */
(function () {
    'use strict';
    const API = window.DSB_API_BASE_URL
        || (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'http://localhost:5000' : 'https://ddei-app-kh6q.vercel.app');
    const WHATSAPP = 'https://wa.me/2347065342818';

    function el(tag, attributes = {}, ...children) {
        const node = document.createElement(tag);
        for (const [name, value] of Object.entries(attributes)) {
            if (value == null || value === false) continue;
            if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
            else if (name === 'text') node.textContent = value;
            else node.setAttribute(name, value === true ? '' : value);
        }
        node.append(...children.filter(Boolean));
        return node;
    }

    async function request(path, body) {
        const headers = { 'Content-Type': 'application/json' };
        const token = localStorage.getItem('dsb_token');
        if (token) headers.Authorization = `Bearer ${token}`;
        let response;
        try {
            response = await fetch(API + path, { method: body ? 'POST' : 'GET', headers, body: body && JSON.stringify(body) });
        } catch (_) {
            throw new Error('Could not reach the server. Check your connection and try again.');
        }
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw Object.assign(new Error(data.message || 'Something went wrong. Please try again.'), { status: response.status });
        return data;
    }

    const day = (value) => new Date(value).toLocaleString('en-NG', { day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit' });

    /** **bold** and "- " lists only. Everything is added as text, never as HTML. */
    function formatted(text) {
        const box = document.createDocumentFragment();
        let list = null;
        for (const line of String(text).split('\n')) {
            const item = line.match(/^\s*[-•]\s+(.*)/);
            if (!line.trim()) { list = null; continue; }
            const target = item ? el('li') : el('p');
            (item ? item[1] : line).split(/\*\*(.+?)\*\*/g).forEach((part, index) => target.append(index % 2 ? el('strong', { text: part }) : part));
            if (item) {
                if (!list) { list = el('ul'); box.append(list); }
                list.append(target);
            } else {
                list = null;
                box.append(target);
            }
        }
        return box;
    }

    function copyButton(text, label) {
        const button = el('button', { type: 'button', class: 'apply-quiet', text: label });
        button.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(text);
                button.textContent = 'Copied';
            } catch (_) {
                button.textContent = 'Press and hold the reference to copy it';
            }
            setTimeout(() => { button.textContent = label; }, 2500);
        });
        return button;
    }

    function steps(application) {
        const words = { done: 'Done', current: 'Now', next: 'Next' };
        return el('ol', { class: 'apply-steps', 'aria-label': 'Progress' }, ...application.steps.map((step) => el('li', { class: `is-${step.state}`, 'aria-current': step.state === 'current' && 'step' },
            el('span', { class: 'apply-dot', 'aria-hidden': 'true', text: step.state === 'done' ? '✓' : '' }),
            el('span', {}, el('strong', { text: step.name }), el('small', { text: words[step.state] })))));
    }

    const whatsappLink = (application) => el('a', {
        class: 'apply-quiet', target: '_blank', rel: 'noopener',
        href: `${WHATSAPP}?text=${encodeURIComponent(`Hello DDEI. My application reference is ${application.reference} (${application.title}).`)}`,
        text: 'Message us about it',
    });

    /**
     * What someone sees the moment they apply. It replaces the form, so nobody has
     * to look for a small message or wonder whether to send the form again.
     */
    function receipt(container, application, { email = '', emailSent = false, primary } = {}) {
        const title = el('h3', { class: 'apply-title', tabindex: '-1', text: 'Application submitted' });
        container.replaceChildren(el('div', { class: 'apply-receipt' },
            el('div', { class: 'apply-tick', 'aria-hidden': 'true' }),
            title,
            el('p', { class: 'apply-lead', text: `${application.label}: ${application.title}` }),
            el('p', { class: 'apply-when', text: `Received ${day(application.submittedAt)}` }),
            el('div', { class: 'apply-ref' },
                el('span', { text: 'Your reference' }),
                el('strong', { text: application.reference }),
                copyButton(application.reference, 'Copy')),
            el('p', { text: emailSent
                ? 'We have also sent this reference to your email.'
                : 'Take a screenshot or copy this reference. You need it to check progress if you are not logged in.' }),
            steps(application),
            el('p', { text: application.message }),
            el('div', { class: 'apply-actions' },
                primary && el('button', { type: 'button', class: 'holo-btn-ink', text: primary.label, onclick: primary.onClick }),
                el('a', { class: primary ? 'apply-quiet' : 'holo-btn-ink', href: `applications.html?ref=${application.reference}`, text: 'Track my application' }),
                whatsappLink(application))));
        const area = el('div', { class: 'apply-ask' }, el('h4', { text: 'While you wait, ask the AI guide' }));
        container.firstChild.append(area);
        chat(area, {
            greeting: 'Your application is in. Is there anything you would like to know?',
            suggestions: {
                work: ['How can I prepare for an interview?', 'Which course fits this role?', 'Will I be paid?'],
                affiliate: ['How do I find my first buyer?', 'When do I get paid?', 'What is a field marketer?'],
                course: ['Which course should I start with?', 'How do I pay?', 'Can I get a scholarship?'],
            }[application.kind],
            context: () => ({ reference: application.reference, email }),
        });
        // The form may have been scrolled a long way down.
        container.closest('.overflow-y-auto')?.scrollTo({ top: 0 });
        if (!container.closest('.modal-backdrop')) (container.closest('#panel') || container).scrollIntoView({ block: 'start' });
        title.focus({ preventScroll: true });
    }

    function applicationCard(application) {
        return el('article', { class: 'apply-card' },
            el('div', { class: 'apply-card-top' },
                el('div', {},
                    el('p', { class: 'apply-kind', text: application.label }),
                    el('h3', { text: application.title })),
                el('span', { class: `apply-badge${application.decided ? ' is-decided' : ''}`, text: application.status })),
            steps(application),
            el('p', { text: application.message }),
            el('p', { class: 'apply-when', text: `${application.reference} · Sent ${day(application.submittedAt)}` }),
            el('div', { class: 'apply-actions' },
                copyButton(application.reference, 'Copy reference'),
                whatsappLink(application),
                application.kind === 'work' && application.status === 'Selected' && el('a', { class: 'holo-btn-ink', href: 'team.html', text: 'Open my work dashboard' }),
                application.kind === 'affiliate' && el('a', { class: 'apply-quiet', href: 'affiliates.html', text: 'Open the affiliate page' })));
    }

    /** The AI guide. It can only offer the buttons the server allows. */
    function chat(container, { greeting, suggestions = [], context = () => ({}), onAction } = {}) {
        const log = el('div', { class: 'guide-log', role: 'log', 'aria-live': 'polite', 'aria-label': 'Conversation with the AI guide' });
        const quick = el('div', { class: 'guide-quick' });
        const input = el('input', { class: 'guide-input', maxlength: 1000, placeholder: 'Type your question', 'aria-label': 'Your question', autocomplete: 'off' });
        const send = el('button', { type: 'submit', class: 'guide-send', 'aria-label': 'Send' , text: 'Send' });
        const history = [];
        let busy = false;

        function say(role, text, actions = []) {
            const bubble = el('div', { class: `guide-${role}` });
            bubble.append(formatted(text));
            if (actions.length) {
                bubble.append(el('div', { class: 'guide-actions' }, ...actions.map((action) => el('a', {
                    href: action.href,
                    target: /^https:/.test(action.href) && '_blank',
                    rel: /^https:/.test(action.href) && 'noopener',
                    text: action.label,
                    onclick: (event) => onAction?.(action, event),
                }))));
            }
            log.append(bubble);
            // Show the question with its answer if both fit. Otherwise start at the top of
            // the answer, not at its end.
            const asked = role === 'bot' && bubble.previousElementSibling;
            const first = asked && asked.offsetHeight + bubble.offsetHeight + 20 < log.clientHeight ? asked : bubble;
            log.scrollTop = first.offsetTop - log.offsetTop - 8;
            return bubble;
        }

        async function ask(message) {
            if (busy || !message.trim()) return;
            busy = send.disabled = true;
            quick.hidden = true;
            say('user', message);
            const waiting = say('bot', 'Checking…');
            waiting.classList.add('is-waiting');
            try {
                const data = await request('/api/help/chat', { message, history: history.slice(-8), ...context() });
                waiting.remove();
                say('bot', data.reply, data.actions || []);
                history.push({ role: 'user', message }, { role: 'bot', message: data.reply });
            } catch (error) {
                waiting.remove();
                say('bot', `${error.message} You can also message us on WhatsApp.`, [{ label: 'Open WhatsApp', href: WHATSAPP }]);
            } finally {
                busy = send.disabled = false;
            }
        }

        suggestions.forEach((text) => quick.append(el('button', { type: 'button', text, onclick: () => ask(text) })));
        const form = el('form', { class: 'guide-form' }, input, send);
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const message = input.value;
            input.value = '';
            ask(message);
        });
        container.append(log, quick, form, el('p', { class: 'guide-note', text: 'AI answers can be wrong. Never share a password, OTP or card details.' }));
        if (greeting) say('bot', greeting);
        return { ask, focus: () => input.focus() };
    }

    /** "Check my answer": tips on one answer. The applicant still writes it themselves. */
    function answerHelper(field, { form, role = () => '', note = 'Optional. Your answer goes to our AI service for tips. It does not affect your application.' }) {
        const output = el('div', { class: 'apply-tips', 'aria-live': 'polite', hidden: true });
        const button = el('button', { type: 'button', class: 'apply-check', text: form === 'pitch' ? '✨ Check my pitch with AI' : '✨ Check my answer with AI' });
        button.addEventListener('click', async () => {
            const label = button.textContent;
            button.disabled = true;
            button.textContent = 'Reading your answer…';
            output.hidden = false;
            try {
                const data = await request('/api/help/check', { form, answer: field.value, role: role() });
                output.replaceChildren(formatted(data.reply));
            } catch (error) {
                output.replaceChildren(el('p', { text: error.message }));
            } finally {
                button.disabled = false;
                button.textContent = label;
            }
        });
        const box = el('div', { class: 'apply-helper' }, button,
            el('p', { class: 'guide-note', text: note }), output);
        // Outside the label, so pressing the button does not move into the text box.
        (field.closest('label') || field).after(box);
        field.form.addEventListener('reset', () => { output.hidden = true; output.replaceChildren(); });
    }

    /** "5 of 9 done" above a form, updated as people fill it in. */
    function formProgress(form) {
        const text = el('span');
        const bar = el('i');
        const box = el('div', { class: 'apply-progress' }, text, el('div', { 'aria-hidden': 'true' }, bar));
        form.prepend(box);
        const update = () => {
            const fields = [...form.querySelectorAll('[required]')].filter((field) => field.offsetParent !== null);
            if (!fields.length) return;
            const done = fields.filter((field) => field.checkValidity()).length;
            text.textContent = done === fields.length ? 'All done. Press submit to send your application.' : `${done} of ${fields.length} required answers done`;
            bar.style.width = `${(done / fields.length) * 100}%`;
        };
        form.addEventListener('input', update);
        form.addEventListener('change', update);
        form.addEventListener('focusin', update);
        return update;
    }

    // ── Roles ─────────────────────────────────────────────────────────────
    let rolesRequest = null;
    /** Every role and its duties. Asked for once; a failed request can be tried again. */
    function loadRoles() {
        rolesRequest = rolesRequest || request('/api/recruitment/roles').then(({ roles }) => roles).catch((error) => { rolesRequest = null; throw error; });
        return rolesRequest;
    }

    function roleDetails(role) {
        const list = (title, items) => [el('h4', { text: title }), el('ul', {}, ...items.map((text) => el('li', { text })))];
        const facts = [['Pay', role.pay], ['Hours', role.hours], ['Reports to', role.reportsTo]];
        return el('div', { class: 'role-duties' },
            ...list('Your duties', role.duties),
            ...list('How we judge the work', role.results),
            ...list('What you need', role.needs),
            ...list('What you must not do', role.mustNot),
            el('dl', {}, ...facts.flatMap(([name, text]) => [el('dt', { text: name }), el('dd', { text })])));
    }

    /** Shows the duties of the role chosen in a form. The form still works without them. */
    function rolePreview(select) {
        const box = el('details', { class: 'role-inline', hidden: true });
        select.after(box);
        const update = async () => {
            box.hidden = true;
            const chosen = select.value;
            const role = chosen && (await loadRoles().catch(() => [])).find((item) => item.id === chosen);
            if (!role || select.value !== chosen) return;
            box.replaceChildren(el('summary', { text: `Duties of a ${role.title}` }), el('p', { text: role.summary }), roleDetails(role));
            box.hidden = false;
        };
        select.addEventListener('change', update);
        return update;
    }

    window.DDEIApply = { API, applicationCard, answerHelper, chat, el, formProgress, loadRoles, receipt, request, roleDetails, rolePreview };
}());
