/* The work dashboard: daily, weekly and monthly reports, sales pitches and follow-ups. */
(function () {
    'use strict';
    const { answerHelper, el, request, roleDetails } = window.DDEIApply;
    const app = document.getElementById('app');
    const PRODUCTS = { 'hostrx-shop': 'HostRx online shop', 'hostrx-page': 'HostRx page', supplyhq: 'SupplyHQ shop page', 'ddei-course': 'DDEI online course', 'ddei-class': 'DDEI in-person class', partnership: 'Partnership or sponsorship', other: 'Something else' };
    const STAGES = { pitched: 'Not decided yet', interested: 'Interested', won: 'Sale closed', lost: 'Said no' };
    const PERIODS = { day: 'Day', week: 'Week', month: 'Month' };
    const DAY_MS = 86400000;
    let data;
    let view = null;
    let totalsPeriod = 'day';
    let reportPeriod = 'day';
    // Unfinished forms are kept and shown again, so a redraw never loses what someone typed.
    const drafts = {};

    const addDays = (day, days) => new Date(Date.parse(day) + days * DAY_MS).toISOString().slice(0, 10);
    const words = (day, options = { weekday: 'short', day: 'numeric', month: 'short' }) => new Date(day).toLocaleDateString('en-NG', { ...options, timeZone: 'UTC' });
    const isSales = () => data.roles.some((role) => role.group === 'sales');
    const isField = () => data.roles.some((role) => role.id === 'field-marketer');
    const countLabel = () => (isField() ? 'Visits made' : 'Tasks finished');
    const isOpen = (lead) => lead.stage === 'pitched' || lead.stage === 'interested';
    const isDue = (lead) => isOpen(lead) && lead.followUpOn && lead.followUpOn <= data.today;
    const reportFor = (period, startsOn) => data.reports.find((report) => report.period === period && report.startsOn === startsOn);
    const nameOf = (period, startsOn) => {
        if (period === 'month') return words(startsOn, { month: 'long', year: 'numeric' });
        if (period === 'week') return `${words(startsOn)} to ${words(addDays(startsOn, 6))}`;
        return startsOn === data.today ? `Today, ${words(startsOn)}` : words(startsOn);
    };

    async function send(path, method, body) {
        const token = localStorage.getItem('dsb_token');
        const response = await fetch(window.DDEIApply.API + path, { method, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: body && JSON.stringify(body) })
            .catch(() => { throw new Error('Could not reach the server. Your words are still here. Check your connection and try again.'); });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.message || 'Something went wrong. Please try again.');
        return result;
    }

    const input = (name, label, attributes = {}, hint) => el('label', { class: attributes.wide && 'wide' }, label, hint && el('small', { text: hint }), el('input', { name, ...attributes, wide: null }));
    const area = (name, label, hint, attributes = {}) => el('label', { class: 'wide' }, label, hint && el('small', { text: hint }), el('textarea', { name, rows: 3, maxlength: 4000, ...attributes }));
    const select = (name, label, options, chosen) => el('label', {}, label, el('select', { name, required: true }, ...Object.entries(options).map(([value, text]) => el('option', { value, text, selected: value === chosen }))));

    /** One submit path for every form: button state, message and errors. */
    function form(children, label, action) {
        const message = el('p', { class: 'team-message', role: 'status' });
        const button = el('button', { type: 'submit', class: 'holo-btn-ink', text: label });
        const node = el('form', { class: 'team-form' }, ...children, message, el('div', { class: 'wide' }, button));
        node.say = (text, good) => { message.textContent = text; message.className = `team-message ${good ? 'is-good' : 'is-error'}`; };
        node.addEventListener('submit', async (event) => {
            event.preventDefault();
            button.disabled = true;
            button.textContent = 'Saving…';
            node.say('', true);
            try { await action(Object.fromEntries(new FormData(node)), node); } catch (error) { node.say(error.message); }
            button.disabled = false;
            button.textContent = label;
        });
        return node;
    }

    const choice = (options, chosen, label, onChoose) => el('div', { class: 'team-choice', role: 'group', 'aria-label': label },
        ...Object.entries(options).map(([value, text]) => el('button', { type: 'button', text, 'aria-pressed': String(value === chosen), onclick: () => onChoose(value) })));

    // ── Totals ────────────────────────────────────────────────────────────
    function totals() {
        const now = data.totals[totalsPeriod];
        const cells = [['Pitches', now.pitch], ['Follow-ups', now.followup], ['Sales you closed', now.won], [countLabel(), now.count], ['Hours', now.hours]];
        const sales = data.confirmedSales;
        return el('section', { class: 'mt-6', 'aria-label': 'Your totals' },
            choice({ day: 'Today', week: 'This week', month: 'This month' }, totalsPeriod, 'Show totals for', (value) => { totalsPeriod = value; renderTop(); }),
            el('dl', { class: 'team-totals' }, ...cells.map(([name, value]) => el('div', {}, el('dt', { text: name }), el('dd', { text: value })))),
            sales && el('div', { class: 'team-panel team-goal' },
                el('strong', { text: `${sales.thisMonth} of ${sales.needed} confirmed shop sales this month` }),
                el('div', { 'aria-hidden': 'true' }, el('i', { style: `width:${Math.min(100, (sales.thisMonth / sales.needed) * 100)}%` })),
                el('p', { text: `${sales.needed} or more earns the ₦${sales.salaryNGN.toLocaleString('en-NG')} salary. Only paid HostRx orders with your code count here, not the sales you type in.` })));
    }

    function checklist() {
        const { off, working, duties } = data.tasks;
        const save = async (change) => {
            try { data.tasks = (await send('/api/team/duties', 'PUT', change)).tasks; } catch (error) { alert(error.message); }
            renderTop();
        };
        const row = (period, duty) => el('li', {}, duty.id
            ? el('label', {}, el('input', { type: 'checkbox', checked: duty.done, onchange: (event) => save({ period, id: duty.id, done: event.target.checked }) }), el('span', { text: duty.text }))
            : el('p', { class: duty.done && 'is-done' }, el('span', { class: 'team-auto', 'aria-hidden': 'true', text: duty.done ? '✓' : '○' }), el('span', { text: `${duty.text}${duty.done ? ' (done)' : ''}` })));
        const group = (title, period) => {
            const left = duties[period].filter((duty) => !duty.done).length;
            return el('section', {}, el('h3', { text: title }), el('p', { class: 'soft', text: left ? `${left} left` : 'All finished' }), el('ul', {}, ...duties[period].map((duty) => row(period, duty))));
        };
        return el('section', { class: 'team-panel team-duties', 'aria-label': 'Your duties' },
            data.reminder && el('p', { class: 'team-note', text: `AgentOS at ${new Date(data.reminder.createdAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' })}: ${data.reminder.title}` }),
            el('div', { class: 'team-duty-groups' }, group(off ? 'Today: off' : 'Today', 'day'), group('This week', 'week'), group('This month', 'month')),
            el('div', { class: 'apply-actions' }, el('button', { type: 'button', class: 'apply-quiet', text: off ? 'I am working today' : 'I am not working today', onclick: () => save({ off: !off }) })),
            el('p', { class: 'guide-note', text: working ? 'Tick a duty when you finish it. AgentOS reminds you at 8:00 and 17:00, and reports finished and unfinished duties to your manager each evening.' : 'No reminder is sent on a day you are not working.' }));
    }

    function nextStep() {
        const due = data.leads.filter(isDue).length;
        const missing = !reportFor('day', data.today);
        if (!due && !missing) return el('p', { class: 'apply-notice mt-5', text: 'Today’s report is saved and no follow-up is due.' });
        return el('div', { class: 'apply-notice mt-5' },
            el('strong', { text: [due && `${due} ${due === 1 ? 'follow-up is' : 'follow-ups are'} due.`, missing && 'Today’s report is not written yet.'].filter(Boolean).join(' ') }),
            el('div', { class: 'apply-actions', style: 'margin-top:.7rem' },
                due > 0 && el('button', { type: 'button', class: 'apply-quiet', text: 'See follow-ups', onclick: () => show('leads') }),
                missing && el('button', { type: 'button', class: 'apply-quiet', text: 'Write today’s report', onclick: () => { reportPeriod = 'day'; show('reports'); } })));
    }

    // ── Pitches and follow-ups ────────────────────────────────────────────
    function replaceLead(result, lead) {
        data.totals = result.totals;
        data.tasks = result.tasks;
        data.leads = [result.lead, ...data.leads.filter((item) => item !== lead)].filter(Boolean);
        render();
    }

    function leadForm() {
        const node = form([
            input('name', 'Person or business', { required: true, maxlength: 160, autocomplete: 'off' }),
            input('place', 'Market, street or town', { maxlength: 160, autocomplete: 'off' }),
            input('contact', 'Phone or WhatsApp', { type: 'tel', maxlength: 160, autocomplete: 'off' }, 'Only with their permission.'),
            select('product', 'What did you offer?', PRODUCTS, isField() ? 'hostrx-shop' : 'ddei-course'),
            area('pitch', 'Your sales pitch', 'What did you say to them?', { required: true, minlength: 10, maxlength: 2000 }),
            select('stage', 'How did they answer?', STAGES, 'pitched'),
            input('followUpOn', 'Follow up on', { type: 'date', min: data.today, value: addDays(data.today, 2) }, 'Leave empty if there is nothing to follow up.'),
        ], 'Save pitch', async (values) => {
            const result = await send('/api/team/leads', 'POST', values);
            delete drafts.pitch;
            replaceLead(result);
            flash(`Saved: ${result.lead.name}.`);
        });
        answerHelper(node.elements.pitch, { form: 'pitch', note: 'Optional. Your pitch goes to our AI service for tips. Leave out names and phone numbers.' });
        node.querySelector('.apply-helper').classList.add('wide');
        return node;
    }

    function leadCard(lead) {
        const last = [...lead.history].reverse().find((event) => event.note);
        const phone = /^\+?[\d\s()-]{7,}$/.test(lead.contact) && lead.contact.replace(/[^\d+]/g, '');
        const card = el('article', { class: `team-item${isDue(lead) ? ' is-due' : ''}` },
            el('header', {}, el('h4', { text: lead.name }), el('span', { class: 'apply-badge', text: STAGES[lead.stage] })),
            el('p', { class: 'soft', text: [PRODUCTS[lead.product], lead.place, !phone && lead.contact].filter(Boolean).join(' · ') }),
            isOpen(lead) && el('p', { text: lead.followUpOn ? `${lead.followUpOn < data.today ? 'Late. Was due' : 'Follow up'} ${lead.followUpOn === data.today ? 'today' : words(lead.followUpOn)}` : 'No follow-up date' }),
            last && el('p', { text: `Last note, ${words(last.on)}: ${last.note}` }),
            el('details', {}, el('summary', { text: 'Pitch and history' }),
                el('p', { text: lead.pitch }),
                ...lead.history.map((event) => el('p', { class: 'soft', text: `${words(event.on)}: ${{ pitch: 'Pitched', followup: 'Followed up', won: 'Sale closed', lost: 'Said no' }[event.kind]}${event.note ? `. ${event.note}` : ''}` }))));
        const actions = el('div', { class: 'apply-actions' },
            phone && el('a', { class: 'apply-quiet', href: `tel:${phone}`, text: 'Call' }));
        if (isOpen(lead)) {
            const record = el('button', { type: 'button', class: 'apply-quiet', text: 'Record a follow-up', onclick: () => {
                record.remove();
                const node = form([
                    area('note', 'What happened?', null, { required: true, minlength: 3, maxlength: 1000, rows: 2 }),
                    select('stage', 'How do they feel now?', STAGES, lead.stage),
                    input('followUpOn', 'Next follow-up', { type: 'date', min: data.today, value: addDays(data.today, 3) }),
                ], 'Save follow-up', async (values) => {
                    replaceLead(await send(`/api/team/leads/${lead.id}/follow-up`, 'POST', values), lead);
                    flash(`Follow-up saved: ${lead.name}.`);
                });
                card.append(node);
                node.elements.note.focus();
            } });
            actions.prepend(record);
        }
        actions.append(el('button', { type: 'button', class: 'apply-quiet', text: 'Delete', onclick: async () => {
            if (!confirm(`Delete ${lead.name} and its history? Your totals will go down. This cannot be undone.`)) return;
            try { replaceLead(await send(`/api/team/leads/${lead.id}`, 'DELETE'), lead); } catch (error) { alert(error.message); }
        } }));
        card.append(actions);
        return card;
    }

    function leadsView() {
        const byDate = (a, b) => (a.followUpOn || '9999').localeCompare(b.followUpOn || '9999');
        const due = data.leads.filter(isDue).sort(byDate);
        const later = data.leads.filter((lead) => isOpen(lead) && !isDue(lead)).sort(byDate);
        const closed = data.leads.filter((lead) => !isOpen(lead));
        const list = (title, leads) => leads.length > 0 && el('section', { class: 'mt-6' }, el('h3', { class: 'text-xl font-bold', text: `${title} (${leads.length})` }), el('div', { class: 'team-list' }, ...leads.map(leadCard)));
        return el('div', {},
            drafts.pitch = drafts.pitch || el('details', { class: 'team-panel', open: !data.leads.length }, el('summary', { class: 'text-xl font-bold cursor-pointer', text: 'Record a sales pitch' }), leadForm()),
            list('Due now', due), list('Coming up', later), list('Closed', closed));
    }

    // ── Reports ───────────────────────────────────────────────────────────
    function reportsView() {
        const node = drafts[reportPeriod] = drafts[reportPeriod] || reportForm();
        const past = data.reports.filter((report) => report.period === reportPeriod);
        return el('div', {},
            el('section', { class: 'team-panel' }, choice({ day: 'Daily', week: 'Weekly', month: 'Monthly' }, reportPeriod, 'Report for', (value) => { reportPeriod = value; render(); }), node),
            past.length > 0 && el('section', { class: 'mt-6' }, el('h3', { class: 'text-xl font-bold', text: 'Saved reports' }), el('div', { class: 'team-list' }, ...past.map(reportCard))));
    }

    function reportForm() {
        const current = data.periods[reportPeriod];
        const starts = reportPeriod === 'day' ? Array.from({ length: 8 }, (_, index) => addDays(current, -index))
            : [current, reportPeriod === 'week' ? addDays(current, -7) : `${addDays(current, -1).slice(0, 7)}-01`];
        const isDay = reportPeriod === 'day';
        const node = form([
            select('startsOn', `Which ${reportPeriod}?`, Object.fromEntries(starts.map((start) => [start, nameOf(reportPeriod, start)])), current),
            ...(isDay ? [input('hours', 'Hours worked', { type: 'number', min: 0, max: 24, step: 0.5, inputmode: 'decimal' }), input('count', countLabel(), { type: 'number', min: 0, max: 500, step: 1, inputmode: 'numeric' })] : []),
            area('done', isDay ? 'What did you do?' : `What did you achieve this ${reportPeriod}?`, null, { required: true, minlength: 10, rows: 4 }),
            area('problems', 'Problems, or help you need'),
            area('next', isDay ? 'Plan for tomorrow' : `Plan for next ${reportPeriod}`),
        ], 'Save report', async (values) => {
            const { report, totals: latest, tasks } = await send('/api/team/reports', 'PUT', { ...values, period: reportPeriod });
            data.totals = latest;
            data.tasks = tasks;
            delete drafts[reportPeriod];
            data.reports = [report, ...data.reports.filter((item) => item.id !== report.id)].sort((a, b) => b.startsOn.localeCompare(a.startsOn));
            render();
            flash('Report saved. Your manager can read it now.');
        });
        const fill = () => {
            const saved = reportFor(reportPeriod, node.elements.startsOn.value);
            for (const name of ['done', 'problems', 'next', 'hours', 'count']) if (node.elements[name]) node.elements[name].value = saved?.[name] ?? '';
            node.say(saved ? 'You already saved this one. You can change it.' : '', true);
        };
        node.elements.startsOn.addEventListener('change', fill);
        fill();
        if (!isDay) {
            const button = el('button', { type: 'button', class: 'apply-check', text: '✨ Draft it from my daily reports' });
            button.addEventListener('click', async () => {
                const typed = ['done', 'problems', 'next'].some((name) => node.elements[name].value.trim());
                if (typed && !confirm('Replace what is in the boxes with a new draft?')) return;
                button.disabled = true;
                node.say('Reading your daily reports…', true);
                try {
                    const draft = await send('/api/team/draft', 'POST', { period: reportPeriod, startsOn: node.elements.startsOn.value });
                    for (const name of ['done', 'problems', 'next']) node.elements[name].value = draft[name];
                    node.say(draft.mode === 'agent' ? 'AI wrote this draft from your daily reports. Correct it, then save.' : 'These are your daily reports together. Shorten them, then save.', true);
                } catch (error) { node.say(error.message); }
                button.disabled = false;
            });
            node.children[0].after(el('div', { class: 'wide' }, button, el('p', { class: 'guide-note', text: 'Optional. Your daily reports for this period go to our AI service. Nothing is saved until you press Save report.' })));
        }
        return node;
    }

    function reportCard(report) {
        const isDay = report.period === 'day';
        return el('article', { class: 'team-item' },
            el('header', {}, el('h4', { text: nameOf(report.period, report.startsOn) }), report.reviewedAt && el('span', { class: 'apply-badge', text: 'Read by your manager' })),
            isDay && el('p', { class: 'soft', text: `${report.hours} hours · ${countLabel()}: ${report.count}` }),
            el('p', { text: report.done }),
            report.problems && el('p', { text: `Problems: ${report.problems}` }),
            report.next && el('p', { text: `Plan: ${report.next}` }),
            report.managerNote && el('p', { class: 'team-note', text: `Your manager: ${report.managerNote}` }));
    }

    // ── The page ──────────────────────────────────────────────────────────
    function flash(text) {
        const box = document.getElementById('flash');
        box.textContent = text;
        box.scrollIntoView({ block: 'center' });
    }
    function show(name) { view = name; render(); document.getElementById('views').scrollIntoView({ block: 'start' }); }

    function render() {
        const views = { leads: isSales() ? 'Pitches and follow-ups' : 'People and follow-ups', reports: 'Reports', duties: 'My duties' };
        const content = { leads: leadsView, reports: reportsView, duties: () => el('div', {}, ...data.roles.map((role) => el('section', { class: 'team-panel' }, el('h2', { class: 'text-2xl font-bold', text: role.title }), roleDetails(role)))) };
        app.replaceChildren(
            el('h1', { class: 'text-4xl font-bold leading-tight', text: `Hello, ${data.name.split(' ')[0]}` }),
            el('p', { class: 'text-lg text-slate-600 mt-2', text: `${data.roles.map((role) => role.title).join(' and ')} · ${words(data.today, { weekday: 'long', day: 'numeric', month: 'long' })}` }),
            el('div', { id: 'top' }),
            el('div', { id: 'views', class: 'mt-8', style: 'scroll-margin-top:7rem' }, choice(views, view, 'Dashboard sections', show)),
            el('p', { id: 'flash', class: 'team-message is-good mt-3', role: 'status', }),
            content[view]());
        renderTop();
    }

    /** The parts that change on their own, without touching the forms below. */
    function renderTop() {
        document.getElementById('top').replaceChildren(nextStep(), checklist(), totals());
    }

    const logIn = () => app.replaceChildren(
        el('h1', { class: 'text-4xl font-bold', text: 'Work dashboard' }),
        el('p', { class: 'text-lg text-slate-600 mt-3', text: 'For people who hold a role with us. Log in with the account you applied with.' }),
        el('div', { class: 'apply-actions' }, el('a', { class: 'holo-btn-ink', href: '/?login=1&next=team', text: 'Log in' }), el('a', { class: 'apply-quiet', href: 'roles.html', text: 'See roles and duties' })));

    function noRole(text) {
        const node = form([input('reference', 'Your reference', { required: true, maxlength: 20, placeholder: 'JOB-7KQ2MXRA', autocapitalize: 'characters', autocomplete: 'off' })], 'Connect my role', async (values) => {
            await send('/api/team/claim', 'POST', values);
            await load();
        });
        app.replaceChildren(
            el('h1', { class: 'text-4xl font-bold', text: 'No role on this account yet' }),
            el('p', { class: 'text-lg text-slate-600 mt-3', text }),
            el('section', { class: 'team-panel' }, el('h2', { class: 'text-xl font-bold', text: 'Were you selected?' }),
                el('p', { text: 'If you applied without logging in, enter the reference from your application. This account must use the same email.' }), node),
            el('div', { class: 'apply-actions' }, el('a', { class: 'apply-quiet', href: 'roles.html', text: 'See roles and duties' }), el('a', { class: 'apply-quiet', href: 'applications.html', text: 'Track my application' })));
    }

    async function load() {
        if (!localStorage.getItem('dsb_token')) return logIn();
        try {
            data = await request('/api/team/me');
            view = view || (isSales() ? 'leads' : 'reports');
            render();
        } catch (error) {
            if (error.status === 401) return logIn();
            if (error.status === 403) return noRole(error.message);
            app.replaceChildren(el('p', { text: error.message }), el('button', { type: 'button', class: 'apply-quiet mt-3', text: 'Try again', onclick: load }));
        }
    }
    load();
}());
