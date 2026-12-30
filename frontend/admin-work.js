// Admin screens for vacancies, confirmed placements and affiliates.
// Uses adminRequest, escapeHtml, resetListUI and handleListError from admin.html.
(function () {
  const TYPES = { 'full-time': 'Full-time', 'part-time': 'Part-time', contract: 'Contract', internship: 'Internship', apprenticeship: 'Apprenticeship' };
  const BACKGROUNDS = { graduate: 'Graduate', nysc: 'NYSC member', postgraduate: 'Postgraduate', undergraduate: 'Undergraduate', other: 'Other' };
  const BUTTON = 'px-3 py-1.5 border rounded-lg text-xs font-semibold hover:bg-slate-50';
  const INPUT = 'w-full border rounded-xl px-3 py-2 bg-white';
  const el = (id) => document.getElementById(id);
  const naira = (value) => `₦${Number(value || 0).toLocaleString('en-NG')}`;
  const day = (value) => (value ? new Date(value).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Africa/Lagos' }) : '—');
  // YYYY-MM-DD in Nigerian time, the format date inputs need.
  const inputDay = (value) => (value ? new Date(value).toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' }) : '');
  let editingJob = null;

  const send = (path, method, body) => adminRequest(path, { method, body: body && JSON.stringify(body) });

  function field(name, label, { type = 'text', options, wide, rows, max } = {}) {
    let control;
    if (options) {
      control = `<select name="${name}" class="${INPUT}"><option value="">Choose…</option>${Object.entries(options).map(([value, text]) => `<option value="${value}">${escapeHtml(text)}</option>`).join('')}</select>`;
    } else if (rows) {
      control = `<textarea name="${name}" rows="${rows}" maxlength="${max}" class="${INPUT}"></textarea>`;
    } else {
      control = `<input name="${name}" type="${type}" ${max ? `maxlength="${max}"` : ''} class="${INPUT}">`;
    }
    return `<label class="block ${wide ? 'md:col-span-2' : ''}"><span class="block font-medium mb-1">${label}</span>${control}</label>`;
  }

  const checkbox = (name, label) => `<label class="md:col-span-2 flex items-start gap-2"><input name="${name}" type="checkbox" class="mt-1"><span>${label}</span></label>`;
  const formMessage = '<p data-message class="md:col-span-2 text-sm" role="status"></p>';

  function say(form, text, isError) {
    const message = form.querySelector('[data-message]');
    message.textContent = text;
    message.className = `md:col-span-2 text-sm ${isError ? 'text-red-600' : 'text-emerald-700'}`;
  }

  function actionButton(label, handler) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = BUTTON;
    button.textContent = label;
    button.addEventListener('click', async () => {
      button.disabled = true;
      try { await handler(); } catch (err) { alert(err.message); } finally { button.disabled = false; }
    });
    return button;
  }

  function addRow(body, cells, buttons) {
    const row = document.createElement('tr');
    row.className = 'border-t align-top';
    row.innerHTML = `${cells.map((cell) => `<td class="px-4 py-3">${cell}</td>`).join('')}<td class="px-4 py-3"><div class="flex flex-wrap gap-2"></div></td>`;
    row.querySelector('div:last-child').append(...buttons);
    body.append(row);
  }

  const emptyRow = (body, columns, text) => { body.innerHTML = `<tr><td colspan="${columns}" class="px-4 py-6 text-center text-slate-500">${text}</td></tr>`; };

  // ── Vacancies ──────────────────────────────────────────────────────────────

  function jobValues(form) {
    const values = Object.fromEntries(new FormData(form));
    values.paidWorkConfirmed = form.elements.paidWorkConfirmed.checked;
    return values;
  }

  function editJob(job) {
    editingJob = job;
    const form = el('jobForm');
    form.reset();
    say(form, '');
    el('jobFormTitle').textContent = job ? `Edit: ${job.title}` : 'Add a vacancy';
    if (!job) return;
    for (const control of form.elements) {
      if (!control.name) continue;
      if (control.type === 'checkbox') control.checked = job[control.name] === true;
      else control.value = control.type === 'date' ? inputDay(job[control.name]) : job[control.name] || '';
    }
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  async function buildJobForm() {
    const form = el('jobForm');
    if (form.dataset.ready) return;
    const { skills } = await adminRequest('/api/skills');
    if (form.dataset.ready) return;
    form.dataset.ready = 'true';
    form.innerHTML = [
      field('title', 'Job title', { max: 160 }),
      field('employer', 'Employer', { max: 180 }),
      field('engagementType', 'Type of work', { options: TYPES }),
      field('skillId', 'Skill track (optional)', { options: Object.fromEntries(skills.map((skill) => [skill.id, skill.name])) }),
      field('pay', 'Pay, for example ₦150,000 a month', { max: 160 }),
      field('location', 'Location, for example Remote (Nigeria)', { max: 160 }),
      field('applyUrl', 'Application link (https://)', { type: 'url', max: 1000 }),
      field('applyEmail', 'Or application email', { type: 'email', max: 320 }),
      field('closesAt', 'Closing date', { type: 'date' }),
      field('description', 'Description', { rows: 4, max: 5000, wide: true }),
      field('verificationNote', 'How you checked this employer (private)', { rows: 2, max: 2000, wide: true }),
      checkbox('paidWorkConfirmed', 'I confirm this pays a salary, fee or stipend. It is not commission only, and applicants pay nothing.'),
      formMessage,
      '<div class="md:col-span-2 flex flex-wrap gap-2"><button type="submit" value="published" class="px-5 py-2.5 bg-[#0A66C2] text-white rounded-xl font-semibold">Publish</button><button type="submit" value="draft" class="px-5 py-2.5 border rounded-xl font-semibold">Save as draft</button><button type="button" data-clear class="px-5 py-2.5 text-slate-600 font-semibold">Clear</button></div>',
    ].join('');
    form.querySelector('[data-clear]').addEventListener('click', () => editJob(null));
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const button = event.submitter;
      button.disabled = true;
      const status = button.value;
      try {
        const path = editingJob ? `/api/admin/opportunities/${editingJob._id}` : '/api/admin/opportunities';
        await send(path, editingJob ? 'PATCH' : 'POST', { ...jobValues(form), status });
        editJob(null);
        say(form, status === 'published' ? 'Published. It is now on the site.' : 'Draft saved. It is not on the site.');
        await refreshJobs();
      } catch (err) {
        say(form, err.message, true);
      } finally {
        button.disabled = false;
      }
    });
  }

  function jobStatus(job) {
    if (job.status === 'published' && new Date(job.closesAt) <= new Date()) return 'Expired, off the site';
    return { draft: 'Draft', published: 'On the site', closed: 'Closed' }[job.status];
  }

  async function refreshJobs() {
    const { opportunities } = await adminRequest('/api/admin/opportunities');
    const body = el('jobsBody');
    body.innerHTML = '';
    if (!opportunities.length) emptyRow(body, 6, 'No vacancies yet. The homepage tells visitors there are none open.');
    for (const job of opportunities) {
      const buttons = [actionButton('Edit', () => editJob(job))];
      if (job.status === 'published') {
        buttons.push(actionButton('Close', async () => { await send(`/api/admin/opportunities/${job._id}`, 'PATCH', { status: 'closed' }); await refreshJobs(); }));
      }
      addRow(body, [
        `<strong>${escapeHtml(job.title)}</strong><br><span class="text-xs text-slate-500">${escapeHtml(job.employer)}</span>`,
        escapeHtml(TYPES[job.engagementType] || '—'), escapeHtml(job.pay || '—'), day(job.closesAt), jobStatus(job),
      ], buttons);
    }
  }

  // ── Placements ─────────────────────────────────────────────────────────────

  function buildPlacementForm() {
    const form = el('placementForm');
    if (form.dataset.ready) return;
    form.dataset.ready = 'true';
    form.innerHTML = [
      field('participantName', 'Person', { max: 120 }),
      field('participantEmail', 'Their email', { type: 'email', max: 320 }),
      field('employer', 'Employer', { max: 180 }),
      field('jobTitle', 'Job title', { max: 160 }),
      field('engagementType', 'Type of work', { options: TYPES }),
      field('startedAt', 'Start date', { type: 'date' }),
      field('evidence', 'Evidence, for example offer letter dated 3 May or employer confirmed by email', { rows: 2, max: 2000, wide: true }),
      checkbox('consent', 'This person agreed to be counted in anonymous reporting.'),
      formMessage,
      '<div class="md:col-span-2"><button type="submit" class="px-5 py-2.5 bg-[#0A66C2] text-white rounded-xl font-semibold">Record placement</button></div>',
    ].join('');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const button = event.submitter;
      button.disabled = true;
      try {
        await send('/api/admin/placements', 'POST', { ...Object.fromEntries(new FormData(form)), consent: form.elements.consent.checked });
        form.reset();
        say(form, 'Placement recorded.');
        await refreshPlacements();
      } catch (err) {
        say(form, err.message, true);
      } finally {
        button.disabled = false;
      }
    });
  }

  async function refreshPlacements() {
    const { placements } = await adminRequest('/api/admin/placements');
    const body = el('placementsBody');
    body.innerHTML = '';
    if (!placements.length) emptyRow(body, 6, 'No placements recorded yet.');
    for (const item of placements) {
      addRow(body, [
        `<strong>${escapeHtml(item.participantName)}</strong><br><span class="text-xs text-slate-500">${escapeHtml(item.participantEmail)}</span>`,
        `${escapeHtml(item.jobTitle)}<br><span class="text-xs text-slate-500">${escapeHtml(item.employer)}</span>`,
        TYPES[item.engagementType], day(item.startedAt), `<span class="text-xs">${escapeHtml(item.evidence)}</span>`,
      ], [actionButton('Delete', async () => {
        if (!confirm(`Delete the placement record for ${item.participantName}? This cannot be undone.`)) return;
        await send(`/api/admin/placements/${item._id}`, 'DELETE');
        await refreshPlacements();
      })]);
    }
  }

  async function loadJobs() {
    const { errorEl } = resetListUI();
    try {
      buildPlacementForm();
      await Promise.all([buildJobForm(), refreshJobs(), refreshPlacements()]);
    } catch (err) {
      handleListError(err, errorEl);
    }
  }

  // ── Affiliates ─────────────────────────────────────────────────────────────

  async function decide(affiliate, status) {
    const { emailSent } = await send(`/api/admin/affiliates/${affiliate._id}`, 'PATCH', { status });
    await loadAffiliates();
    if (emailSent === false) alert('Saved, but the email could not be sent. Please tell the applicant yourself.');
  }

  async function payout(affiliate) {
    const reference = prompt(`This records a transfer you have already made. It does not send money.\n\nAmount: ${naira(affiliate.readyNGN)} to ${affiliate.fullName}\n\nEnter the bank transfer reference:`);
    if (!reference) return;
    const { emailSent } = await send(`/api/admin/affiliates/${affiliate._id}/payouts`, 'POST', { payoutReference: reference, amountNGN: affiliate.readyNGN });
    await loadAffiliates();
    if (!emailSent) alert('Recorded, but the email could not be sent. Please tell the affiliate yourself.');
  }

  async function showSales(affiliate) {
    const { commissions } = await adminRequest(`/api/admin/affiliates/${affiliate._id}/commissions`);
    const body = el('affiliateSalesBody');
    body.innerHTML = '';
    el('affiliateSalesTitle').textContent = `Sales by ${affiliate.fullName}`;
    el('affiliateSales').classList.remove('hidden');
    if (!commissions.length) emptyRow(body, 6, 'No confirmed sales yet.');
    for (const sale of commissions) {
      const note = sale.status === 'paid' ? `Paid ${day(sale.paidOutAt)}, ref ${sale.payoutReference}` : sale.status === 'void' ? `Cancelled: ${sale.voidReason}` : new Date(sale.payableAt) > new Date() ? `Held until ${day(sale.payableAt)}` : 'Ready to pay';
      addRow(body, [
        day(sale.soldAt),
        `${escapeHtml(sale.product)}<br><span class="text-xs text-slate-500">${escapeHtml(sale.paymentReference)}</span>`,
        naira(sale.saleAmountNGN), `${naira(sale.commissionNGN)} (${sale.ratePercent}%)`, escapeHtml(note),
      ], sale.status === 'owed' ? [actionButton('Cancel', async () => {
        const reason = prompt('Why is this commission being cancelled? For example, the sale was refunded.');
        if (!reason) return;
        await send(`/api/admin/affiliate-commissions/${sale.id}/void`, 'POST', { reason });
        await loadAffiliates();
        await showSales(affiliate);
      })] : []);
    }
    el('affiliateSales').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const bankCell = (affiliate) => {
    const bank = affiliate.payout;
    return bank?.accountNumber
      ? `${escapeHtml(bank.bankName)}<br><strong>${escapeHtml(bank.accountNumber)}</strong><br><span class="text-xs text-slate-500">${escapeHtml(bank.accountName)}</span>`
      : 'Not added yet. Ask the affiliate to add it on their dashboard.';
  };
  const monthName = (month) => new Date(`${month}-15`).toLocaleDateString('en-NG', { month: 'long', year: 'numeric' });

  async function setField(affiliate, active) {
    if (!confirm(active
      ? `Make ${affiliate.fullName} a field marketer from today?\n\nSign a written agreement with them first.`
      : `End ${affiliate.fullName}'s field marketer role today?\n\nSalary already earned stays due.`)) return;
    const { emailSent } = await send(`/api/admin/affiliates/${affiliate._id}/field-role`, 'PUT', { active });
    await loadAffiliates();
    if (!emailSent) alert('Saved, but the email could not be sent. Please tell them yourself.');
  }

  async function paySalary(affiliate, salary) {
    const reference = prompt(`This records a transfer you have already made. It does not send money.\n\nSalary: ${naira(salary.amountNGN)} to ${affiliate.fullName} for ${monthName(salary.month)}\n\nEnter the bank transfer reference:`);
    if (!reference) return;
    const { emailSent } = await send(`/api/admin/affiliates/${affiliate._id}/salaries`, 'POST', { month: salary.month, payoutReference: reference });
    await loadAffiliates();
    if (!emailSent) alert('Recorded, but the email could not be sent. Please tell them yourself.');
  }

  function showFieldTeam(affiliates, terms) {
    el('fieldTermsNote').textContent = `${naira(terms.salaryNGN)} salary, on top of commission, for each month with ${terms.salesForSalary} or more HostRx sales of ${naira(terms.minimumSaleNGN)} or more. The expected minimum is ${terms.minimumSales}. A month appears here once it is over. To count someone in your employment figures, record them under Jobs & Placements with evidence.`;
    const body = el('fieldBody');
    body.innerHTML = '';
    const isDue = (salary) => salary.status === 'due';
    const team = affiliates.filter(({ field }) => field && (field.active || field.salaries.some(isDue)));
    if (!team.length) emptyRow(body, 5, 'No field marketers yet. Choose “Make field marketer” beside an approved affiliate.');
    for (const affiliate of team) {
      const { field } = affiliate;
      const due = field.salaries.filter(isDue);
      const buttons = due.map((salary) => actionButton(`Record ${monthName(salary.month)} salary`, () => paySalary(affiliate, salary)));
      if (!affiliate.fieldEndedAt) buttons.push(actionButton('End role', () => setField(affiliate, false)));
      addRow(body, [
        `<strong>${escapeHtml(affiliate.fullName)}</strong><br><span class="text-xs text-slate-500">${escapeHtml(affiliate.phone)}<br>Started ${day(field.startedAt)}</span>`,
        bankCell(affiliate),
        field.active ? `${field.salesThisMonth} of ${terms.salesForSalary} sales` : 'Not active',
        due.length ? due.map((salary) => `${monthName(salary.month)}: <strong>${naira(salary.amountNGN)}</strong> (${salary.sales} sales)`).join('<br>') : '—',
      ], buttons);
    }
  }

  function showPayouts(affiliates) {
    const body = el('payoutsBody');
    body.innerHTML = '';
    const due = affiliates.filter((affiliate) => affiliate.readyNGN > 0).sort((a, b) => b.readyNGN - a.readyNGN);
    if (!due.length) emptyRow(body, 5, 'Nothing is ready to pay.');
    for (const affiliate of due) {
      addRow(body, [
        `<strong>${escapeHtml(affiliate.fullName)}</strong><br><span class="text-xs text-slate-500">${escapeHtml(affiliate.phone)}</span>`,
        bankCell(affiliate),
        affiliate.payout?.updatedAt ? day(affiliate.payout.updatedAt) : '—', `<strong>${naira(affiliate.readyNGN)}</strong>`,
      ], [actionButton('Record payout', () => payout(affiliate))]);
    }
  }

  async function loadAffiliates() {
    const { errorEl } = resetListUI();
    const body = el('affiliatesBody');
    el('affiliateSales').classList.add('hidden');
    try {
      const { affiliates, fieldTerms } = await adminRequest('/api/admin/affiliates');
      body.innerHTML = '';
      showPayouts(affiliates);
      showFieldTeam(affiliates, fieldTerms);
      if (!affiliates.length) emptyRow(body, 8, 'No affiliate applications yet.');
      for (const affiliate of affiliates) {
        const buttons = [];
        if (affiliate.status !== 'approved') buttons.push(actionButton('Approve', () => decide(affiliate, 'approved')));
        if (affiliate.status === 'pending') buttons.push(actionButton('Reject', () => decide(affiliate, 'rejected')));
        if (affiliate.status === 'approved') buttons.push(actionButton('Suspend', () => decide(affiliate, 'suspended')));
        if (affiliate.status === 'approved' && (!affiliate.fieldStartedAt || affiliate.fieldEndedAt)) buttons.push(actionButton('Make field marketer', () => setField(affiliate, true)));
        if (affiliate.referralCode) buttons.push(actionButton('Sales', () => showSales(affiliate)));
        addRow(body, [
          `<strong>${escapeHtml(affiliate.fullName)}</strong><br><span class="text-xs text-slate-500">${escapeHtml(affiliate.email)}<br>${escapeHtml(affiliate.phone)}<br>${escapeHtml(affiliate.location)}${affiliate.reference ? `<br>Ref: ${escapeHtml(affiliate.reference)}` : ''}</span>`,
          `${BACKGROUNDS[affiliate.background]}<br><span class="text-xs text-slate-500">${escapeHtml(affiliate.institution)}</span>`,
          `<p class="text-xs max-w-xs whitespace-pre-wrap">${escapeHtml(affiliate.promotionPlan)}</p>${affiliate.wantsFieldRole ? '<p class="text-xs font-semibold mt-1">Wants to be a field marketer</p>' : ''}`,
          `${escapeHtml(affiliate.status)}<br><span class="text-xs text-slate-500">${escapeHtml(affiliate.referralCode || '')}</span>`,
          affiliate.sales, naira(affiliate.owedNGN), naira(affiliate.paidNGN),
        ], buttons);
      }
    } catch (err) {
      handleListError(err, errorEl);
    }
  }

  // ── Team ───────────────────────────────────────────────────────────────────

  const totalsText = (totals) => `Hours: ${totals.hours}<br>Daily reports: ${totals.daysReported}<br>Pitches: ${totals.pitch}<br>Follow-ups: ${totals.followup}<br>Sales closed: ${totals.won}`;
  const box = (html) => { const item = document.createElement('article'); item.className = 'border rounded-2xl p-4 text-sm whitespace-pre-line break-words'; item.innerHTML = html; return item; };
  const none = (text) => box(escapeHtml(text));

  async function showMember(member) {
    const { reports, leads } = await adminRequest(`/api/admin/team/${member.id}`);
    el('teamWorkTitle').textContent = `${member.name}: ${member.roles.join(', ')}`;
    el('teamWork').classList.remove('hidden');
    const PERIODS = { day: 'Day', week: 'Week from', month: 'Month from' };
    el('teamReports').replaceChildren(...(reports.length ? reports.map((report) => {
      const item = box(`<strong>${PERIODS[report.period]} ${day(report.startsOn)}</strong>${report.reviewedAt ? ' · read' : ''}${report.period === 'day' ? `\n${report.hours} hours, ${report.count} visits or tasks` : ''}\n${escapeHtml(report.done)}${report.problems ? `\n<strong>Problems:</strong> ${escapeHtml(report.problems)}` : ''}${report.next ? `\n<strong>Plan:</strong> ${escapeHtml(report.next)}` : ''}`);
      const note = document.createElement('textarea');
      note.className = `${INPUT} mt-2`; note.rows = 2; note.maxLength = 2000; note.value = report.managerNote;
      note.setAttribute('aria-label', 'Your note to them'); note.placeholder = 'Your note to them (optional)';
      item.append(note, actionButton(report.reviewedAt ? 'Save note' : 'Mark as read', async () => {
        await send(`/api/admin/team/reports/${report.id}`, 'PATCH', { managerNote: note.value });
        await loadTeam();
        await showMember(member);
      }));
      return item;
    }) : [none('No reports yet.')]));
    const STAGES = { pitched: 'Not decided yet', interested: 'Interested', won: 'Sale closed', lost: 'Said no' };
    el('teamLeads').replaceChildren(...(leads.length ? leads.map((lead) => box(`<strong>${escapeHtml(lead.name)}</strong> · ${STAGES[lead.stage]}\n${escapeHtml([lead.place, lead.contact].filter(Boolean).join(', '))}${lead.followUpOn ? `\nFollow up ${day(lead.followUpOn)}` : ''}\n<strong>Pitch:</strong> ${escapeHtml(lead.pitch)}${lead.history.filter((event) => event.note).map((event) => `\n${day(event.on)}: ${escapeHtml(event.note)}`).join('')}`)) : [none('No pitches recorded yet.')]));
    el('teamWork').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function loadTeam() {
    const { errorEl } = resetListUI();
    el('teamWork').classList.add('hidden');
    try {
      const { team, unlinked } = await adminRequest('/api/admin/team');
      const body = el('teamBody');
      body.innerHTML = '';
      el('teamUnlinked').textContent = unlinked.length ? `Hired without an account: ${unlinked.map(({ name, reference }) => `${name}${reference ? ` (${reference})` : ''}`).join(', ')}. Ask them to log in at ddei.online/team and enter their reference.` : '';
      if (!team.length) emptyRow(body, 7, 'Nobody holds a team role yet. Choose “hired” in Work With Us, or make an affiliate a field marketer.');
      for (const member of team) {
        addRow(body, [
          `<strong>${escapeHtml(member.name)}</strong><br><span class="text-slate-600">${escapeHtml(member.roles.join(', '))}<br>${escapeHtml(member.phone)}</span>`,
          member.lastDaily ? day(member.lastDaily) : 'None yet', totalsText(member.week), totalsText(member.month), member.overdue, member.unread,
        ], [actionButton('Open', () => showMember(member))]);
      }
    } catch (err) {
      handleListError(err, errorEl);
    }
  }

  window.DDEIWork = { loadJobs, loadAffiliates, loadTeam };
})();
