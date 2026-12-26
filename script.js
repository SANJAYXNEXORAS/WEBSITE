/* ===== EDIT YOUR DETAILS HERE ===== */
const CONFIG = {
  github: 'https://github.com/SANJAYXNEXORAS',
  instagram: 'https://www.instagram.com/sa.nj.ay.zz/',
  email: 'your-email@example.com',
  formEndpoint: '' // add your form service or backend URL to enable sending
};
// image: '' uses generated artwork. repo: '' hides the repository button.
const PROJECTS = [
  {name:'Port Check Toolkit', cat:['Python','Networking'], tech:'Python, sockets', text:'Demo idea: check ports on your own lab machines.'},
  {name:'Network Monitor', cat:['Networking'], tech:'Python, SQL', text:'Demo idea: log uptime for devices you manage.'},
  {name:'Phishing Text Classifier', cat:['AI Security','Python'], tech:'Python, scikit-learn', text:'Demo idea: experiment with spotting suspicious messages.'},
  {name:'Log Report Automation', cat:['Automation','Python'], tech:'Python', text:'Demo idea: summarise sample log files.'},
  {name:'Web Header Review', cat:['Web Security'], tech:'JavaScript', text:'Demo idea: explain HTTP security headers.'},
  {name:'Practice Pentest Lab', cat:['Web Security','Networking'], tech:'Linux, virtual machines', text:'Demo idea: an isolated, authorised learning lab.'}
].map(p => ({image:'', repo:'', ...p}));
const COUNTERS = [['Lab exercises',12],['Demo projects',6],['Research topics',7]]; // SAMPLE DATA
const GALLERY = ['Cybersecurity','Technology','AI & Innovation','Research','Projects','Workspace'].flatMap((c,i) => [0,1].map(n => ({cat:c, src:art(c, i*2+n)})));

const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const card = (icon, title, text, extra='') => `<article class="card"><i class="fa-solid fa-${icon}"></i><h3>${title}</h3><p>${text}</p>${extra}</article>`;

function art(label, i) {
  const h = i % 2 ? 420 : 300, col = i % 3 ? '#19BFFF' : '#39FF88';
  let shapes = '';
  for (let k = 0; k < 7; k++) {
    const x = 40 + (k*97 + i*53) % 320, y = 40 + (k*71 + i*89) % (h-100);
    shapes += `<path d="M200 ${h/2}L${x} ${y}" stroke="${col}" opacity=".35"/><circle cx="${x}" cy="${y}" r="${4+k}" fill="${col}"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="${h}"><rect width="400" height="${h}" fill="#101D2C"/>${shapes}<text x="20" y="${h-20}" fill="#EAF2F8" font-family="sans-serif" font-size="20">${label.replace('&','&amp;')}</text></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

/* Navigation and links */
const sections = ['Home','About','Services','Gallery','Projects','Research','Security Lab','Founder','Contact'];
const links = sections.map(s => `<a href="#${s.toLowerCase().replace(' ','-')}">${s}</a>`).join('');
$('#menu').innerHTML = links;
$('#footLinks').innerHTML = '<h4>Quick links</h4>' + links;
$$('[data-link]').forEach(a => Object.assign(a, {href:CONFIG[a.dataset.link], target:'_blank', rel:'noopener noreferrer'}));
$$('[data-email]').forEach(e => e.textContent = CONFIG.email);
const setMenu = open => { $('#nav').classList.toggle('open', open); $('#burger').setAttribute('aria-expanded', open); };
$('#burger').onclick = () => setMenu(!$('#nav').classList.contains('open'));
$('#menu').onclick = e => e.target.matches('a') && setMenu(false);
addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

/* Theme */
try { if (localStorage.theme === 'light') document.documentElement.classList.add('light'); } catch {}
$('#theme').onclick = () => {
  const light = document.documentElement.classList.toggle('light');
  try { localStorage.theme = light ? 'light' : 'dark'; } catch {}
};

/* Content */
$('#serviceGrid').innerHTML = [
  ['user-secret','Ethical Hacking','Authorised testing to find weaknesses before others do.'],
  ['magnifying-glass','Vulnerability Assessment','Identifying and prioritising security gaps.'],
  ['network-wired','Network Security','Designing and hardening connected systems.'],
  ['brain','AI Security Research','Studying how AI systems can fail or be attacked.'],
  ['gears','Security Automation','Scripting repetitive defensive tasks.'],
  ['globe','Web Application Security','Protecting sites against common web flaws.'],
  ['comments','Cybersecurity Consulting','Practical guidance on reducing risk.'],
  ['graduation-cap','Security Awareness','Helping people recognise everyday threats.']
].map(([i,t,d]) => card(i,t,d,`<button class="btn" data-info="${t}: ${d} This is an area of focus. Contact us to discuss it.">Learn More</button>`)).join('');

$('#researchGrid').innerHTML = [
  ['robot','Artificial Intelligence Security','Protecting models, data and prompts.'],
  ['chart-line','Machine Learning in Cybersecurity','Finding patterns in security data.'],
  ['satellite-dish','AI Threat Detection','Exploring anomaly detection and its false alarms.'],
  ['vial','Automated Security Testing','Repeatable checks for authorised systems.'],
  ['bug','Emerging Cyber Threats','Following how attack techniques change.'],
  ['diagram-project','Next-Generation Network Defence','Zero trust and segmentation.'],
  ['scale-balanced','AI Safety and Security','Keeping AI behaviour reliable and accountable.']
].map(r => card(...r)).join('');

const LABS = {
  'Cybersecurity Learning':['book','The CIA triad: confidentiality, integrity and availability. Use it to ask what a control protects.'],
  'Networking Fundamentals':['network-wired','How many usable hosts fit in an IPv4 subnet?<label>Prefix (1 to 30)<input id="demo" type="number" min="1" max="30" value="24"></label>', v => v>=1 && v<=30 && Number.isInteger(+v) ? `${2**(32-v)-2} usable hosts` : 'Enter a whole number from 1 to 30.'],
  'Python Security Experiments':['code','Password length check. Do not type a real password.<label>Sample password<input id="demo"></label><p>Python idea: use the secrets module for random tokens.</p>', v => v.length >= 14 ? 'Good length. Also keep it unique.' : 'Short: aim for 14 or more characters.'],
  'Safe Penetration Testing Concepts':['clipboard-check','1. Get written permission. 2. Agree the scope. 3. Test carefully. 4. Report findings. 5. Verify fixes.'],
  'Web Security Demonstrations':['globe','Output encoding turns markup into harmless text.<label>Sample input<input id="demo" value="<b>hello</b>"></label>', v => v.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')],
  'Linux and Kali Linux Learning':['terminal','Start with: pwd (where am I), ls -l (list files), chmod (permissions), man (help). Use Kali in a virtual machine.'],
  'Security Challenges':['flag','Challenge: decode this Base64 text: TkVYT1JB<label>Your answer<input id="demo"></label>', v => v.trim().toUpperCase()==='NEXORA' ? 'Correct!' : 'Not yet.']
};
$('#labGrid').innerHTML = Object.entries(LABS).map(([t,l]) => card(l[0],t,'Interactive learning card.',`<button class="btn" data-lab="${t}">Open demo</button>`)).join('');

$('#techGrid').innerHTML = Object.entries({
  Programming:['python Python','html5 HTML','css3-alt CSS','js JavaScript','database SQL'],
  Cybersecurity:['dragon Kali Linux','linux Linux','network-wired Networking','user-secret Ethical Hacking','globe Web Security'],
  Development:['git-alt Git','github GitHub','code VS Code'],
  'Emerging Technology':['robot Artificial Intelligence','brain Machine Learning','shield AI Security']
}).map(([g,items]) => `<article class="card"><h3>${g}</h3><ul class="chips">${items.map(x => {
  const [i,...n] = x.split(' ');
  const brand = ['python','html5','css3-alt','js','linux','git-alt','github'].includes(i);
  return `<li><i class="fa-${brand?'brands':'solid'} fa-${i}"></i> ${n.join(' ')}</li>`;
}).join('')}</ul></article>`).join('');

$('#counters').innerHTML = COUNTERS.map(([l,n]) => `<div class="card"><span class="count" data-to="${n}">${n}</span>${l} (sample)</div>`).join('');

$('#projectGrid').innerHTML = PROJECTS.map((p,i) => `<article class="card" data-cat="${p.cat}"><img src="${p.image || art(p.cat[0], i*2)}" alt=""><h3>${p.name}</h3><p>${p.text}</p><small>${p.tech}</small><div class="row"><button class="btn" data-info="${p.name} (demo entry). ${p.text} Stack: ${p.tech}.">View Project</button>${p.repo ? `<a class="btn ghost" href="${p.repo}" target="_blank" rel="noopener">GitHub repository</a>` : ''}</div></article>`).join('');

$('#galleryGrid').innerHTML = GALLERY.map((g,i) => `<button data-cat="${g.cat}" data-i="${i}" aria-label="Open ${g.cat} image"><img src="${g.src}" alt="${g.cat} placeholder artwork" loading="lazy"></button>`).join('');

function filters(bar, grid, names) {
  bar.innerHTML = ['All',...names].map((n,i) => `<button class="btn ghost" aria-pressed="${!i}">${n}</button>`).join('');
  bar.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', bar).forEach(x => x.setAttribute('aria-pressed', x === b));
    [...grid.children].forEach(c => c.hidden = b.textContent !== 'All' && !c.dataset.cat.split(',').includes(b.textContent));
  };
}
filters($('#galleryFilters'), $('#galleryGrid'), [...new Set(GALLERY.map(g => g.cat))]);
filters($('#projectFilters'), $('#projectGrid'), ['Python','AI Security','Networking','Web Security','Automation']);

$('#faqList').innerHTML = [
  ['What is NEXORA SECURITY +?','A cybersecurity-focused technology brand.'],
  ['What areas of cybersecurity does NEXORA focus on?','Ethical hacking, AI security, network defence, security research, automation and digital protection.'],
  ['What is ethical hacking?','Testing systems with permission to find and help fix weaknesses.'],
  ['What is AI security?','Protecting AI systems from attack and misuse, and applying AI to defence.'],
  ['Where can I explore NEXORA projects?','In the <a href="#projects">Projects section</a> and on GitHub.'],
  ['How can I connect with NEXORA?','Use the <a href="#connect">Connect section</a> for GitHub and Instagram.']
].map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');

/* Dialogs and lightbox */
const modal = $('#modal'), box = $('#lightbox');
const show = html => { $('#modalBody').innerHTML = html; modal.showModal(); };
let current = 0;
const view = i => { current = i; $('img', box).src = GALLERY[i].src; $('img', box).alt = $('p', box).textContent = GALLERY[i].cat; };
const step = d => {
  const list = $$('#galleryGrid button:not([hidden])').map(b => +b.dataset.i);
  view(list[(list.indexOf(current) + d + list.length) % list.length]);
};
document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  const d = t.dataset;
  if (d.info) show(`<p>${d.info}</p>`);
  if (d.legal) show(d.legal === 'privacy'
    ? '<h3>Privacy Policy (draft)</h3><p>This site saves your theme choice in your browser. The form sends nothing unless a form service is configured. Fonts and icons load from third-party CDNs. Update this before launch.</p>'
    : '<h3>Terms and Conditions (draft)</h3><p>Content is for education only. Test only systems you own or are authorised to test. Have these terms reviewed before launch.</p>');
  if (d.lab) {
    const [, html, run] = LABS[d.lab];
    show(`<h3>${d.lab}</h3><p>${html}</p><p id="out" aria-live="polite"></p>`);
    if (run) ($('#demo').oninput = () => $('#out').textContent = run($('#demo').value))();
  }
  if (d.i) { view(+d.i); box.showModal(); }
  if (d.step) step(+d.step);
  if (t.matches('.close')) t.closest('dialog').close();
});
box.onkeydown = e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); };
$('#full').onclick = () => document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen?.().catch(() => toast('Full screen is not available here.', true));
box.onclose = () => document.fullscreenElement && document.exitFullscreen();

/* Toast and form */
let timer;
function toast(msg, bad) {
  const t = $('#toast');
  t.textContent = msg; t.className = 'show' + (bad ? ' error' : '');
  clearTimeout(timer); timer = setTimeout(() => t.className = '', 5000);
}
$('#form').onsubmit = async e => {
  e.preventDefault();
  const form = e.target;
  const bad = $$('input,textarea', form).filter(f => {
    const invalid = !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
    f.setAttribute('aria-invalid', invalid);
    return invalid;
  });
  if (bad.length) { bad[0].focus(); return toast('Fill in the highlighted fields with valid details.', true); }
  if (!CONFIG.formEndpoint) return toast('Your details are valid, but nothing was sent: messaging is not connected yet.', true);
  try {
    const res = await fetch(CONFIG.formEndpoint, {method:'POST', body:new FormData(form), headers:{Accept:'application/json'}});
    if (!res.ok) throw new Error();
    form.reset(); toast('Message sent.');
  } catch { toast('Message not sent. Please try again.', true); }
};

/* Scroll: navbar, top button, active link */
function onScroll() {
  $('#nav').classList.toggle('solid', scrollY > 30);
  $('#top').classList.toggle('show', scrollY > 600);
  const now = sections.map(s => s.toLowerCase().replace(' ','-')).filter(id => $('#'+id).getBoundingClientRect().top < innerHeight/3).pop();
  $$('#menu a').forEach(a => a.classList.toggle('active', a.hash === '#'+now));
}
addEventListener('scroll', onScroll, {passive:true}); onScroll();
$('#top').onclick = () => scrollTo({top:0});

/* Reveal and counters */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !calm) {
  const io = new IntersectionObserver(entries => entries.forEach(({isIntersecting, target}) => {
    if (!isIntersecting) return;
    io.unobserve(target); target.classList.add('in');
    const c = $('.count', target);
    if (c) { let n = 0; const id = setInterval(() => { c.textContent = ++n; if (n >= c.dataset.to) clearInterval(id); }, 80); }
    setTimeout(() => target.classList.remove('reveal','in'), 700); // restore hover effects
  }));
  $$('h2,.card,.two').forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

/* Cursor ring and hero network */
addEventListener('pointermove', e => $('#cursor').style.transform = `translate(${e.clientX}px,${e.clientY}px)`);
const cv = $('#net'), ctx = cv.getContext('2d');
let dots = [];
function resize() {
  cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
  dots = Array.from({length:Math.min(80, cv.width/16)}, () => ({x:Math.random()*cv.width, y:Math.random()*cv.height, vx:Math.random()-.5, vy:Math.random()-.5}));
}
function draw() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  dots.forEach((p,i) => {
    p.x += p.vx*.5; p.y += p.vy*.5;
    if (p.x < 0 || p.x > cv.width) p.vx *= -1;
    if (p.y < 0 || p.y > cv.height) p.vy *= -1;
    ctx.fillStyle = i % 2 ? '#19BFFF' : '#39FF88';
    ctx.fillRect(p.x-2, p.y-2, 4, 4);
    dots.slice(i+1).forEach(q => {
      if (Math.hypot(p.x-q.x, p.y-q.y) > 120) return;
      ctx.strokeStyle = '#19BFFF33'; ctx.beginPath(); // right-angle traces, like a circuit board
      ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke();
    });
  });
  if (!calm) requestAnimationFrame(draw);
}
addEventListener('resize', () => { resize(); if (calm) draw(); });
resize(); draw();
$('#loader').classList.add('done');
