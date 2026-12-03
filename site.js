/* Website behavior. Normally you only need to edit content.js. */
(() => {
'use strict';
const C=window.COURSE_CONTENT, main=document.getElementById('main'), nav=document.getElementById('nav'), menu=document.getElementById('menu-toggle');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=v=>{const s=String(v??'').trim(); if(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s))return s; if(!s||/^(javascript|data|vbscript):/i.test(s)||s.startsWith('//')) return '';return esc(s)};
const txt=esc, img=(src,alt,cls='wide-image')=>src?`<img class="${cls}" src="${url(src)}" alt="${txt(alt)}">`:'';
const p=arr=>(arr||[]).map(x=>`<p>${txt(x)}</p>`).join('');
const hash=s=>`#${encodeURIComponent(s)}`;
const arrow='<span aria-hidden="true">↗</span>';
const btn=(label,route)=>`<a class="button" href="${hash(route)}">${txt(label)} ${arrow}</a>`;
const head=(label,title,lead='',back='')=>`<section class="wrap page-head">${back?`<a class="back" href="${hash(back)}">← Back to collection</a>`:''}<p class="eyebrow">${txt(label)}</p><h1>${txt(title)}</h1>${lead?`<p class="lead">${txt(lead)}</p>`:''}</section>`;
const art=`<div class="hero-art" aria-hidden="true"><div class="art-label"><span>Media / Culture / Society</span><span>01</span></div><svg viewBox="0 0 500 440" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="#e5efaf" stroke-opacity=".13" stroke-width=".8"/></pattern><clipPath id="circle"><circle cx="250" cy="220" r="156"/></clipPath></defs><rect width="500" height="440" fill="url(#grid)"/><g fill="none" stroke="#d9e98d" stroke-width="1.2"><circle cx="250" cy="220" r="157"/><circle cx="250" cy="220" r="171" opacity=".35"/><ellipse cx="250" cy="220" rx="65" ry="157"/><ellipse cx="250" cy="220" rx="115" ry="157"/><ellipse cx="250" cy="220" rx="157" ry="54"/><ellipse cx="250" cy="220" rx="157" ry="106"/><path d="M93 220H407M250 63V377"/><g transform="rotate(-36 250 220)"><ellipse cx="250" cy="220" rx="222" ry="65" stroke-width="2.1"/><circle cx="437" cy="255" r="7" fill="#d9e98d"/></g><g transform="rotate(38 250 220)"><ellipse cx="250" cy="220" rx="205" ry="49" stroke-opacity=".55"/></g></g><g fill="#d9e98d"><circle cx="250" cy="220" r="5"/><circle cx="137" cy="113" r="5"/><circle cx="356" cy="326" r="5"/></g><g stroke="#d9e98d" stroke-opacity=".7"><path d="M62 73h24m-12-12v24M415 367h24m-12-12v24"/></g></svg><div class="art-caption">Ideas in circulation · Course repository</div></div>`;
function projectCard(q){return `<a class="project-card" href="${hash('project/'+q.id)}">${q.image?img(q.image,q.imageAlt,'project-cover'):'<div class="project-placeholder">STUDENT PROJECT</div>'}<div class="small">${txt(q.type||'Student project')} ${q.topic?' / '+txt(q.topic):''}</div><h3>${txt(q.title)}</h3><p>${txt(q.authors)}</p><p>${txt(q.summary)}</p></a>`}
function home(){const featured=C.projects.slice(0,3);return `<section class="wrap hero"><div class="hero-copy"><p class="eyebrow">${txt(C.institution)} · Course portfolio</p><h1>${txt(C.tagline)}</h1><p class="lead">${txt(C.intro)}</p>${btn('Explore student projects',C.semesters[0]?.id||'topics')}</div>${C.homeImage?`<figure class="hero-figure">${img(C.homeImage,C.homeImageAlt,'hero-image')}<figcaption>Media, technology & creative inquiry <span>01 / Course portfolio</span></figcaption></figure>`:art}</section><section class="wrap section"><div class="section-header"><h2>Student project repository</h2><p>A growing collection of student research, ideas and creative work, organized by semester.</p></div><div class="semester-grid">${C.semesters.map(s=>{const count=C.projects.filter(q=>q.semester===s.id).length;return `<a class="semester-card" href="${hash(s.id)}">${img(s.image,s.imageAlt,'semester-image')}<div class="semester-copy"><div class="card-top"><span class="small">${count?count+' project'+(count===1?'':'s'):txt(s.status)}</span><span class="arrow" aria-hidden="true">↗</span></div><h3>${txt(s.title)}</h3><p>${txt(s.description)}</p></div></a>`}).join('')}</div><div class="announcement"><h3>${C.projects.length?'About the repository':'The repository is coming to life'}</h3><p>${txt(C.announcement)}</p></div></section><section class="wrap section home-topics"><div class="section-header"><h2>Ideas we explore</h2><a class="text-link" href="#topics">View all course topics ↗</a></div><div class="topic-grid">${C.topics.slice(0,3).map(topicCard).join('')}</div></section>${featured.length?`<section class="wrap section"><div class="section-header"><h2>Selected student work</h2></div><div class="project-grid">${featured.map(projectCard).join('')}</div></section>`:''}`}
function course(){return head('About / Course','About the course',C.course.intro)+`<section class="wrap body-section"><div class="editorial-split">${img(C.course.image,C.course.imageAlt,'editorial-image')}<div class="reading">${p(C.course.paragraphs)}${btn('Explore course topics','topics')}</div></div></section>`}
function objectives(){return head('About / Objectives','Learning objectives','What students are working toward throughout the course.')+`<section class="wrap body-section"><div class="editorial-split objectives-split">${img(C.objectivesImage,C.objectivesImageAlt,'editorial-image')}<ol class="numbered">${C.objectives.map((x,i)=>`<li><span class="number">${String(i+1).padStart(2,'0')}</span><span>${txt(x)}</span></li>`).join('')}</ol></div></section>`}
function professor(){const q=C.professor;return head('About / Professor','Meet the professor')+`<section class="wrap body-section"><div class="profile">${q.photo?img(q.photo,q.photoAlt,'profile-photo'):'<div class="profile-placeholder">Instructor profile<br>Photo forthcoming</div>'}<div class="reading"><h2>${txt(q.name)}</h2><p style="margin-top:14px">${txt(q.role)}</p>${p(q.bio)}${q.website?`<a class="button" href="${url(q.website)}" rel="noopener noreferrer">Professional website ${arrow}</a>`:''}</div></div></section>`}
function topicCard(t,i){return `<article class="topic-card">${img(t.image,t.imageAlt,'topic-image')}<div class="topic-copy"><span class="small">${String(i+1).padStart(2,'0')} / Course theme</span><h3>${txt(t.title)}</h3><p>${txt(t.description)}</p></div></article>`}
function topics(){return head('Explore / Course topics','Ideas we explore','Key themes at the intersection of media, culture, technology and society.')+`<section class="wrap body-section"><div class="topic-grid">${C.topics.map(topicCard).join('')}</div></section>`}
function semester(s){const projects=C.projects.filter(q=>q.semester===s.id);return head('Student projects / '+s.year,s.title,s.description)+`<section class="wrap body-section">${img(s.image,s.imageAlt,'semester-banner')}${projects.length?`<div class="section-header"><h2>Student work</h2><p>${projects.length} published project${projects.length===1?'':'s'}</p></div><div class="project-grid">${projects.map(projectCard).join('')}</div>`:`<div class="empty"><div><p class="eyebrow">${txt(s.status)}</p><h2>Student work coming soon.</h2></div><div><p>${s.id==='fall-2026'?'This space is reserved for our students’ creative and research projects. Once the work is ready and approved for public sharing, it will appear in this gallery.':'This collection will open when student projects from this semester are ready for public sharing.'}</p><p style="margin-top:15px">Check back to explore the collection.</p></div></div>`}<div style="margin-top:30px">${btn('All semester collections','home')}</div></section>`}
function safeVideo(v){try{const u=new URL(v);return u.protocol==='https:'&&((['www.youtube.com','www.youtube-nocookie.com','youtube.com'].includes(u.hostname)&&u.pathname.startsWith('/embed/'))||(u.hostname==='player.vimeo.com'&&u.pathname.startsWith('/video/')))?url(v):''}catch{return ''}}
function project(q){const s=C.semesters.find(s=>s.id===q.semester);const video=safeVideo(q.video);const related=C.projects.filter(x=>x.semester===q.semester&&x.id!==q.id).slice(0,3);return head((s?.title||'Student projects')+' / '+(q.type||'Project'),q.title,q.summary,s?.id||'home')+`<section class="wrap body-section project-detail"><p class="eyebrow">${txt(q.authors)}${q.topic?' / '+txt(q.topic):''}</p>${video?`<iframe class="video" src="${video}" title="${txt(q.title)} — project video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>`:img(q.image,q.imageAlt)}${q.overview?.length?`<div class="reading"><h2>Project overview</h2>${p(q.overview)}</div>`:''}${q.reflection?`<div class="reading"><h2>Student reflection</h2><p>${txt(q.reflection)}</p></div>`:''}${q.gallery?.length?`<h2>Behind the scenes</h2><div class="gallery">${q.gallery.map(g=>`<figure>${img(g.image,g.alt,'gallery-image')}<figcaption>${txt(g.caption)}</figcaption></figure>`).join('')}</div>`:''}${q.link?`<p><a class="button" href="${url(q.link)}" rel="noopener noreferrer">${txt(q.linkLabel||'View project')} ${arrow}</a></p>`:''}${related.length?`<div style="margin-top:45px"><h2>Related projects</h2><div class="project-grid">${related.map(projectCard).join('')}</div></div>`:''}</section>`}
function closeNav(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');nav.querySelectorAll('details').forEach(d=>d.open=false)}
function render(focus=false){let route;try{route=decodeURIComponent(location.hash.slice(1))||'home'}catch{route='home'}if(route==='main'){main.focus();return}const s=C.semesters.find(s=>s.id===route);const q=route.startsWith('project/')?C.projects.find(q=>q.id===route.slice(8)):null;const pages={home,course,objectives,professor,topics};main.innerHTML=Object.hasOwn(pages,route)?pages[route]():s?semester(s):q?project(q):head('Course repository','Page not found','This page is not available.')+`<div class="wrap body-section">${btn('Return home','home')}</div>`;const pageName=s?.title||q?.title||({home:'Course portfolio',course:'About the course',objectives:'Learning objectives',professor:'Professor',topics:'Course topics'}[route]||'Page not found');document.title=`${pageName} — ${C.siteTitle}`;nav.querySelectorAll('[data-page]').forEach(a=>{if(a.dataset.page===(q?.semester||route))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});closeNav();if(focus){window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true})}}
const logos={"connections": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"64\" height=\"64\" rx=\"12\" fill=\"#2448F5\"/><path d=\"M17 42 32 18 48 42Z\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><circle cx=\"17\" cy=\"42\" r=\"6\" fill=\"#D8F54B\"/><circle cx=\"32\" cy=\"18\" r=\"6\" fill=\"#fff\"/><circle cx=\"48\" cy=\"42\" r=\"6\" fill=\"#D8F54B\"/></svg>", "monogram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"64\" height=\"64\" rx=\"12\" fill=\"#17171C\"/><path d=\"M11 44V19L22 34 33 19V44M39 19H53M46 19V34\" stroke=\"#D8F54B\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M53 39H43Q39 39 39 43T43 47H49Q53 47 53 51H39\" fill=\"none\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>", "signal": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" focusable=\"false\" aria-hidden=\"true\"><rect width=\"64\" height=\"64\" rx=\"12\" fill=\"#D8F54B\"/><path d=\"M12 34H21L27 20L36 47L42 31H52\" fill=\"none\" stroke=\"#17171C\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"52\" cy=\"31\" r=\"5\" fill=\"#2448F5\"/></svg>"};
const mark=document.getElementById('brand-mark');if(mark)mark.innerHTML=logos[C.logoStyle]||logos.connections;
document.getElementById('brand-title').textContent=C.siteTitle;document.getElementById('footer-title').textContent=C.siteTitle;document.getElementById('institution').textContent=C.institution;document.getElementById('semester-nav').innerHTML=C.semesters.map(s=>`<a href="${hash(s.id)}" data-page="${txt(s.id)}">${txt(s.title)}</a>`).join('');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)nav.querySelectorAll('details').forEach(other=>{if(other!==d)other.open=false})}));document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeNav();if(e.target.closest('a[href^="#"]')?.getAttribute('href')===location.hash)closeNav()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){const d=nav.querySelector('details[open]');if(d){d.open=false;d.querySelector('summary').focus()}else if(nav.classList.contains('open')){closeNav();menu.focus()}}});window.addEventListener('hashchange',()=>render(true));render();
})();

/* VERSION 4: Electric Lime Editorial Identity */

:root {
    --ink: #17171C;
    --paper: #F2F4FA;
    --white: #FFFFFF;
    --dark: #17171C;
    --lime: #D8F54B;
    --soft: #F2F4FA;
    --muted: #17171C;
    --line: rgba(23, 23, 28, 0.18);
}

/* Main website background */

body {
    background: var(--paper);
    color: var(--ink);
}

/* Dark navigation bar */

.header {
    background: var(--ink);
    color: var(--white);
    border-bottom: 3px solid var(--lime);
}

.brand strong {
    color: var(--white);
}

.brand small {
    color: var(--lime);
}

nav [aria-current="page"] {
    color: var(--lime);
    text-decoration-color: var(--lime);
}

nav a:hover,
nav summary:hover {
    color: var(--lime);
}

.dropdown-panel {
    background: var(--ink);
    color: var(--white);
    border-color: var(--lime);
}

.dropdown-panel a:hover {
    background: var(--lime);
    color: var(--ink);
}

.menu-toggle {
    color: var(--white);
    border-color: var(--lime);
}

/* Hero section */

.hero {
    background: var(--paper);
}

.hero-copy .eyebrow,
.page-head .eyebrow {
    color: var(--ink);
}

.hero-figure figcaption {
    background: var(--paper);
    color: var(--ink);
}

/* Electric lime buttons */

.button {
    background: var(--lime);
    color: var(--ink);
}

.button:hover {
    background: var(--ink);
    color: var(--white);
}

/* Accessible keyboard focus */

button:focus-visible,
a:focus-visible,
summary:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 3px;
    box-shadow: 0 0 0 6px var(--lime);
}

/* Student repository cards */

.semester-card,
.semester-card:first-child,
.semester-card:hover {
    background: var(--white);
}

.semester-copy {
    padding: 22px;
}

.semester-card .small,
.semester-card:first-child .small,
.topic-card .small {
    background: var(--lime);
    color: var(--ink);
    padding: 5px 9px;
    display: inline-block;
}

.semester-card .arrow {
    color: var(--ink);
}

/* Repository announcement */

.announcement {
    background: var(--lime);
    color: var(--ink);
}

.announcement p {
    color: var(--ink);
}

/* Dark Ideas We Explore section */

.home-topics {
    background: var(--ink);
    color: var(--white);
    max-width: none;
    padding-inline: max(48px, calc((100% - 1224px) / 2));
}

.home-topics .topic-card h3 {
    color: var(--white);
}

.home-topics .topic-card p {
    color: var(--paper);
}

.home-topics .topic-card {
    border-bottom-color: rgba(255, 255, 255, 0.25);
}

.section-header .text-link {
    color: var(--ink);
}

.home-topics .section-header .text-link {
    color: var(--lime);
}

/* Interior page headings */

.page-head {
    background: var(--lime);
    color: var(--ink);
    max-width: none;
    padding-inline: max(48px, calc((100% - 1224px) / 2));
}

.page-head .lead {
    color: var(--ink);
}

.body-section {
    background: var(--paper);
}

/* Empty student galleries */

.empty {
    background: var(--ink);
    color: var(--white);
    border-left: 5px solid var(--lime);
}

.empty p {
    color: var(--paper);
}

.empty .eyebrow {
    color: var(--lime);
}

/* Remove blue from alternative logos */

.brand-mark svg rect[fill="#2448F5"] {
    fill: var(--ink);
}

.brand-mark svg circle[fill="#2448F5"] {
    fill: var(--ink);
}

/* Footer */

footer {
    background: var(--ink);
    color: var(--white);
    border-top: 3px solid var(--lime);
}

.footer-title,
.top-link {
    color: var(--lime);
}

.footer-inner p,
.footer-note {
    color: var(--paper);
}

/* Responsive layouts */

@media (max-width: 900px) {
    .home-topics,
    .page-head {
        padding-inline: 28px;
    }
}

@media (max-width: 780px) {
    nav > a,
    .dropdown summary {
        border-top-color: rgba(255, 255, 255, 0.2);
    }
}

@media (max-width: 700px) {
    .home-topics,
    .page-head {
        padding-inline: 20px;
    }

    .semester-copy {
        padding: 18px;
    }
}

