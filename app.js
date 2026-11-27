'use strict';

const state = {
  role: 'student',
  page: 'overview',
  filter: 'All',
  submitted: false,
  applications: [
    { name: 'Provincial Government Scholarship', date: 'Submitted October 18, 2026', status: 'Under Review' }
  ],
  reviews: [
    { name: 'Alexis Santos', program: 'BS Information Technology', scholarship: 'TES', status: 'Pending Review' },
    { name: 'Morgan Reyes', program: 'BS Psychology', scholarship: 'PLDT Foundation', status: 'Pending Review' }
  ]
};

const studentNav = [
  ['overview', '⌂', 'Overview'],
  ['scholarships', '◇', 'Scholarships'],
  ['applications', '▤', 'My Applications'],
  ['announcements', '◉', 'Announcements'],
  ['profile', '○', 'My Profile']
];
const coordinatorNav = [
  ['overview', '⌂', 'Overview'],
  ['reviews', '▣', 'Application Reviews'],
  ['announcements', '◉', 'Announcements']
];
const announcements = [
  { tag: 'SCHOLARSHIP UPDATE', title: 'Provincial Government Scholarship applications are open', text: 'Eligible students may submit an application for the current term. Review the requirements and submit your documents through the Scholarships page.', date: 'October 20, 2026' },
  { tag: 'IMPORTANT REMINDER', title: 'Keep your student profile up to date', text: 'Please check your contact details and enrollment information before applying. The coordinator may contact you if more information is needed.', date: 'October 15, 2026' },
  { tag: 'CAMPUS NEWS', title: 'Welcome to the scholarship portal preview', text: 'This interactive demo shows how scholarship applications, announcements, and review tracking could look. All sample names and records are fictional.', date: 'October 10, 2026' }
];
const opportunities = [
  { name: 'Tertiary Education Subsidy (TES)', type: 'Government', description: 'Financial assistance for qualified students enrolled in an eligible higher education institution.', eligibility: 'Based on eligibility review', deadline: 'November 30, 2026', tag: 'TES' },
  { name: 'Provincial Government Scholarship', type: 'Government', description: 'Scholarship support for eligible students who meet the program requirements and maintain satisfactory academic standing.', eligibility: 'Minimum GWA: 2.00', deadline: 'December 5, 2026', tag: 'Provincial' },
  { name: 'PLDT Foundation Scholarship', type: 'Private', description: 'An opportunity for students pursuing technology and related programs, subject to sponsor criteria.', eligibility: 'Selected degree programs', deadline: 'December 12, 2026', tag: 'PLDT' },
  { name: 'Tulong Dunong Program (TDP)', type: 'Government', description: 'Education assistance for qualified students to help with the cost of higher education.', eligibility: 'Based on eligibility review', deadline: 'January 10, 2027', tag: 'TDP' }
];
const $ = selector => document.querySelector(selector);
const content = $('#content');

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function setRole(role) {
  state.role = role;
  state.page = 'overview';
  $('#loginScreen').hidden = true;
  $('#portal').hidden = false;
  $('#userName').textContent = role === 'student' ? 'Jamie Mendoza' : 'Taylor Coordinator';
  $('#userRole').textContent = role === 'student' ? 'Student applicant' : 'Scholarship coordinator';
  $('#userAvatar').textContent = role === 'student' ? 'JM' : 'TC';
  render();
}

function pageHeading(title, subtitle, action = '') {
  return `<div class="page-heading"><div><h1>${title}</h1><p>${subtitle}</p></div><div class="date-label">◷ &nbsp; October 24, 2026</div>${action}</div>`;
}

function statusBadge(status) {
  const cls = status === 'Approved' ? 'approved' : status === 'Rejected' ? 'rejected' : '';
  return `<span class="status ${cls}">${status}</span>`;
}

function renderOverview() {
  if (state.role === 'coordinator') {
    const pending = state.reviews.filter(item => item.status === 'Pending Review').length;
    return `${pageHeading('Coordinator overview', 'Review student applications and share important updates.')}
      <section class="welcome-strip"><div><h2>Good morning, Taylor</h2><p>You have ${pending} application${pending === 1 ? '' : 's'} awaiting review in this demo.</p></div><span class="welcome-icon">✦</span></section>
      <section class="stats-grid">
        <article class="stat-card"><div class="stat-top">Pending reviews <span class="stat-icon">◷</span></div><p class="stat-value">${pending}</p><p class="stat-foot">Needs coordinator action</p></article>
        <article class="stat-card"><div class="stat-top">Applications reviewed <span class="stat-icon">✓</span></div><p class="stat-value">${state.reviews.filter(item => item.status !== 'Pending Review').length}</p><p class="stat-foot">In this preview session</p></article>
        <article class="stat-card"><div class="stat-top">Active programs <span class="stat-icon">◇</span></div><p class="stat-value">4</p><p class="stat-foot">Open for student applications</p></article>
      </section>
      <section class="panel"><div class="panel-head"><h2>Applications needing review</h2><button class="text-button" data-view="reviews">Review all →</button></div>${reviewRows()}</section>`;
  }
  const app = state.submitted ? 'Under Review' : state.applications[0].status;
  return `${pageHeading('Overview', 'Here’s what’s happening with your scholarship journey.')}
    <section class="welcome-strip"><div><h2>Welcome back, Jamie! <span aria-hidden="true">✦</span></h2><p>Keep your profile updated and check back for application announcements.</p></div><span class="welcome-icon">✦</span></section>
    <section class="stats-grid">
      <article class="stat-card"><div class="stat-top">Active application <span class="stat-icon">▤</span></div><p class="stat-value">${state.submitted ? '2' : '1'}</p><p class="stat-foot">Current academic year</p></article>
      <article class="stat-card"><div class="stat-top">Application status <span class="stat-icon">◷</span></div><p class="stat-value" style="font-size:17px;margin-top:13px">${app}</p><p class="stat-foot">Last updated October 21, 2026</p></article>
      <article class="stat-card"><div class="stat-top">Profile completeness <span class="stat-icon">○</span></div><p class="stat-value">85%</p><p class="stat-foot">Add your latest enrollment details</p></article>
    </section>
    <section class="dashboard-grid">
      <article class="panel"><div class="panel-head"><h2>My applications</h2><button class="text-button" data-view="applications">View all →</button></div>
      ${state.applications.map(item => `<div class="application-row"><div><div class="row-title">${item.name}</div><div class="row-subtitle">${item.date}</div></div>${statusBadge(item.status)}</div>`).join('')}
      </article>
      <article class="panel"><div class="panel-head"><h2>Latest announcement</h2><button class="text-button" data-view="announcements">See all →</button></div>
      <div class="announcement-mini"><h3>${announcements[0].title}</h3><p>${announcements[0].text}</p><small>${announcements[0].date}</small></div></article>
    </section>
    <div style="margin-top:16px"><button class="button button-green" data-view="scholarships">Explore scholarships →</button></div>`;
}

function renderScholarships() {
  const filtered = state.filter === 'All' ? opportunities : opportunities.filter(item => item.type === state.filter);
  return `${pageHeading('Scholarships', 'Explore available programs and start an application.')}
    <div class="filter-row">${['All', 'Government', 'Private'].map(type => `<button class="filter-chip ${state.filter === type ? 'active' : ''}" data-filter="${type}">${type}</button>`).join('')}</div>
    <section class="opportunity-grid">${filtered.map(item => `<article class="scholarship-card"><span class="card-kicker">${item.type.toUpperCase()} SCHOLARSHIP</span><h2>${item.name}</h2><p>${item.description}</p><div class="scholarship-meta"><span>◷ &nbsp; Deadline: ${item.deadline}</span><span>◇ &nbsp; ${item.eligibility}</span></div><button class="button button-green button-small" data-apply="${item.name}">View &amp; apply →</button></article>`).join('')}</section>`;
}

function renderApplications() {
  const steps = [
    ['Application submitted', 'Your application was received by the scholarship office.', 'done'],
    ['Initial review', 'The coordinator is checking your application and requirements.', 'current'],
    ['Decision', 'You will see the decision here when it is available.', '']
  ];
  return `${pageHeading('My Applications', 'Track the progress of your submitted scholarship applications.')}
    <section class="panel"><div class="panel-head"><h2>Provincial Government Scholarship</h2>${statusBadge(state.applications[0].status)}</div>
      <div class="application-row"><div><div class="row-title">Application reference</div><div class="row-subtitle">DEMO-2026-001 • Submitted October 18, 2026</div></div><span class="row-subtitle">Academic Year 2026–2027</span></div>
      <div class="timeline">${steps.map(([title, detail, cls]) => `<div class="timeline-step ${cls}"><span class="timeline-dot"></span><div><strong>${title}</strong><small>${detail}</small></div></div>`).join('')}</div>
    </section>${state.submitted ? `<section class="panel" style="margin-top:14px"><div class="panel-head"><h2>Tertiary Education Subsidy (TES)</h2>${statusBadge('Under Review')}</div><div class="application-row"><div><div class="row-title">Application reference</div><div class="row-subtitle">DEMO-2026-002 • Submitted just now</div></div><span class="row-subtitle">Preview session only</span></div></section>` : ''}
    <p class="row-subtitle" style="margin-top:14px">Status changes shown here are for demonstration and are not saved to a database.</p>`;
}

function renderAnnouncements() {
  const personal = state.role === 'student' && state.reviews.some(item => item.status === 'Approved');
  const list = personal ? [{ tag: 'APPLICATION DECISION', title: 'Your scholarship application was approved!', text: 'Congratulations! Your application has been approved in this preview. Please coordinate with the scholarship office for next steps.', date: 'Just now' }, ...announcements] : announcements;
  return `${pageHeading('Announcements', 'Important updates from the scholarship office.')}
    <section class="announcement-list">${list.map(item => `<article class="announcement-card"><span class="card-kicker">${item.tag}</span><h2>${item.title}</h2><p>${item.text}</p><small>${item.date}</small></article>`).join('')}</section>`;
}

function renderProfile() {
  return `${pageHeading('My Profile', 'Review your student and enrollment details.')}
    <section class="profile-grid">
      <article class="profile-card"><h2>Personal information</h2><div class="detail"><span>Full name</span><strong>Jamie Mendoza</strong></div><div class="detail"><span>Student number</span><strong>2024-00001</strong></div><div class="detail"><span>Email</span><strong>jamie.mendoza@example.edu</strong></div><div class="detail"><span>Contact number</span><strong>09XX XXX 1234</strong></div></article>
      <article class="profile-card"><h2>Enrollment information</h2><div class="detail"><span>Program</span><strong>BS Information Technology</strong></div><div class="detail"><span>Year level</span><strong>3rd Year</strong></div><div class="detail"><span>Academic year</span><strong>2026–2027</strong></div><div class="detail"><span>Account status</span><strong>Approved</strong></div></article>
    </section><p class="row-subtitle" style="margin-top:14px">These fictional profile details are examples only.</p>`;
}

function reviewRows() {
  if (!state.reviews.length) return '<div class="empty-state">No demo applications to display.</div>';
  return state.reviews.map((item, index) => `<div class="application-row"><div><div class="row-title">${item.name}</div><div class="row-subtitle">${item.program} • ${item.scholarship}</div></div>${item.status === 'Pending Review' ? `<div class="review-actions"><button class="button-approve" data-review="${index}" data-decision="Approved">Approve</button><button class="button-reject" data-review="${index}" data-decision="Rejected">Reject</button></div>` : statusBadge(item.status)}</div>`).join('');
}

function renderReviews() {
  return `${pageHeading('Application Reviews', 'Review submitted student applications and record a demo decision.')}
    <section class="panel"><div class="panel-head"><h2>Student applications</h2><span class="row-subtitle">${state.reviews.filter(item => item.status === 'Pending Review').length} awaiting review</span></div>${reviewRows()}</section>
    <p class="row-subtitle" style="margin-top:14px">Approvals and rejections only change the preview screen. No real student is notified.</p>`;
}

function render() {
  const nav = state.role === 'student' ? studentNav : coordinatorNav;
  $('#navigation').innerHTML = nav.map(([key, icon, label]) => `<button class="nav-item ${state.page === key ? 'active' : ''}" data-view="${key}"><span class="nav-icon">${icon}</span>${label}</button>`).join('');
  const labels = Object.fromEntries([...studentNav, ...coordinatorNav].map(([key, , label]) => [key, label]));
  $('#pageName').textContent = labels[state.page] || 'Overview';
  const renderers = { overview: renderOverview, scholarships: renderScholarships, applications: renderApplications, announcements: renderAnnouncements, profile: renderProfile, reviews: renderReviews };
  content.innerHTML = (renderers[state.page] || renderOverview)();
  document.querySelector('.mobile-nav-open')?.classList.remove('mobile-nav-open');
}

$('#enterDemo').addEventListener('click', () => setRole(document.querySelector('.login-choice.active').dataset.role));
document.querySelectorAll('.login-choice').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.login-choice').forEach(choice => choice.classList.toggle('active', choice === button));
}));
$('#switchRole').addEventListener('click', () => {
  $('#portal').hidden = true;
  $('#loginScreen').hidden = false;
  const nextRole = state.role === 'student' ? 'coordinator' : 'student';
  document.querySelectorAll('.login-choice').forEach(button => button.classList.toggle('active', button.dataset.role === nextRole));
  window.scrollTo(0, 0);
});
$('#mobileMenu').addEventListener('click', () => document.body.classList.toggle('mobile-nav-open'));
document.addEventListener('click', event => {
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) {
    state.page = viewButton.dataset.view;
    render();
    content.focus({ preventScroll: true });
    return;
  }
  const filterButton = event.target.closest('[data-filter]');
  if (filterButton) {
    state.filter = filterButton.dataset.filter;
    render();
    return;
  }
  const applyButton = event.target.closest('[data-apply]');
  if (applyButton) {
    if (state.submitted) {
      showToast('You already submitted this demo application.');
      return;
    }
    state.submitted = true;
    state.applications.push({ name: applyButton.dataset.apply, date: 'Submitted October 24, 2026', status: 'Under Review' });
    showToast('Demo application submitted! View My Applications to track it.');
    render();
    return;
  }
  const reviewButton = event.target.closest('[data-review]');
  if (reviewButton) {
    const application = state.reviews[Number(reviewButton.dataset.review)];
    application.status = reviewButton.dataset.decision;
    showToast(`${application.name}'s demo application marked ${application.status.toLowerCase()}.`);
    render();
  }
});
