'use strict';
// Interactive TV preview. All content is added as text, never as HTML.

const params = new URLSearchParams(location.search);
const IDLE_SECONDS = Number(params.get('idle')) || 60;  // go back to Welcome after this long
const WARN_SECONDS = Math.min(10, IDLE_SECONDS / 2);    // "Still there?" shows for this long first
const DEPT_PAGE = 12, DIRECTORY_PAGE = 15;              // people on one page

const $ = id => document.getElementById(id);

// el('div', 'name', 'text', otherElement) makes <div class="name">
function el(tag, cls, ...children) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  e.append(...children.filter(c => c));
  return e;
}
function zh(text, tag = 'span', cls = '') { const e = el(tag, cls, text); e.lang = 'zh'; return e; }
function button(cls, onTap, ...children) {
  const b = el('button', cls, ...children);
  b.type = 'button';
  b.addEventListener('click', onTap);
  return b;
}

// ---- People ----
const toPerson = (p, dept) => ({ title: p[0], name: p[1], role: p[2], quote: p[3], by: p[4], dept });
const fullName = p => (p.title ? p.title + ' ' : '') + p.name;
const STAFF = {};
for (const d of DEPARTMENTS) STAFF[d.id] = d.people.map(p => toPerson(p, d));
const DIRECTORY = Object.values(STAFF).flat().sort((a, b) => a.name.localeCompare(b.name));

// Any part of a name can be looked up, so "Ms Tan Ai Ling" is under T, A and L.
const LINK_WORDS = ['bte', 'binte', 'bin'];
const underLetter = (word, letter) => !LINK_WORDS.includes(word) && word.startsWith(letter);
const hasLetter = (p, letter) => p.name.split(' ').some(w => underLetter(w, letter));

// ---- Classes: form teachers and subject teachers ----
const SUBJECT_ZH = {};
for (const list of Object.values(SAMPLE_SUBJECTS)) for (const [en, chinese] of list) SUBJECT_ZH[en] = chinese;
const byName = name => DIRECTORY.find(p => p.name === name);

// Until the real list arrives, each class gets made-up teachers, the same ones every time.
function sampleClass(c) {
  const teaches = p => !/Engineer|Manager/.test(p.role);  // leave out support staff such as IT
  const n = Number(c), pick = (all, k) => { const list = all.filter(teaches); return list.length ? list[(n * 7 + k * 13) % list.length] : null; };
  const staff = DIRECTORY.filter(p => p.dept.id !== 'leaders' && teaches(p));
  return {
    sample: true,
    form: [staff[(n * 7) % staff.length], staff[(n * 7 + 29) % staff.length]],
    subjects: SAMPLE_SUBJECTS[c < '300' ? 'lower' : 'upper'].map(([en, , dept], k) => [en, pick(STAFF[dept], k)]),
  };
}
function classInfo(c) {
  const real = CLASS_TEACHERS[c];
  if (!real) return sampleClass(c);
  return { form: real.form.map(byName).filter(Boolean), subjects: real.subjects.map(([s, name]) => [s, byName(name)]) };
}

// Shows photos/first-last.jpg if it exists, otherwise a neutral outline.
function photo(p) {
  const box = el('div', 'ph');
  box.innerHTML = '<svg viewBox="0 0 100 110" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><circle cx="50" cy="38" r="21"/><path d="M8 110c0-28 18-43 42-43s42 15 42 43z"/></svg>';
  const img = el('img');
  img.alt = '';
  img.draggable = false;
  img.onerror = () => img.remove();
  img.src = 'photos/' + p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.jpg';
  box.append(img);
  return box;
}

function card(p, onTap) {
  const text = el('div', 'txt', el('div', 'name', fullName(p)), el('div', 'role', p.role), p.quote && el('q', '', p.quote));
  return onTap ? button('card', onTap, photo(p), text) : el('div', 'card', photo(p), text);
}
function peopleGrid(all, onTap) {
  const size = all.length <= 4 ? 'few' : all.length <= 6 ? 'some' : 'many';
  return el('div', 'grid ' + size, ...onePage(all, DEPT_PAGE).map(p => card(p, onTap && (() => onTap(p)))));
}

// ---- Moving between screens ----
// "places" is where the visitor has been, e.g. [home, people, dept]. Welcome is an empty list.
let places = [];
const here = () => places[places.length - 1];
function go(name, arg) { places.push({ name, arg, page: 0 }); render(); }
function back() { places.pop(); render(); }
function home() { places = [{ name: 'home', page: 0 }]; render(); }
function welcome() { places = []; render(); }

let pager = null;  // {at, total, move} for the current screen, set by usePager
function usePager(at, total, move) { if (total > 1) pager = { at, total, move }; }
function onePage(list, size) {
  const place = here();
  usePager(place.page, Math.ceil(list.length / size), step => { place.page += step; render(); });
  return list.slice(place.page * size, (place.page + 1) * size);
}

function heading(en, chinese, sub) {
  return el('div', 'top', el('h1', '', en, zh(chinese)), sub && el('div', 'sub', sub));
}
function notYet(en, chinese, detail) {
  return el('div', 'frame', en, zh(chinese), el('small', '', detail));
}

// ---- Screens: each returns the elements to show ----
const SCREENS = {
  welcome() {
    const begin = el('div', 'begin', el('div', '', 'Touch to begin', zh('轻触屏幕开始')));
    begin.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6"/></svg>');
    return [button('hello', home, el('div', 'pic'),
      el('div', 'side', school(), zh('欢迎', 'div', 'zh'), el('div', 'en', 'Welcome'), begin))];
  },

  home() {
    const tile = (cls, en, chinese, note, name, arg) =>
      button('tile ' + cls, () => go(name, arg), zh(chinese, 'div', 'zh'), el('div', 'en', en), note && el('div', 'note', note));
    return [
      el('div', 'top', school(), clock()),
      el('div', 'homegrid',
        tile('big', 'Our People', '教职员', 'School leaders and departments', 'people'),
        mapTile(),
        tile('', 'My Class', '我的班级', 'Find your form and subject teachers', 'classes'),
        tile('', 'Staff Directory', '教职员名录', 'Find someone by name', 'directory'),
        tile('', 'Award Winners', '得奖者', 'MOE Service Excellence Award', 'group', 'msea'),
        tile('', 'Our Community', '社区伙伴', 'Advisory Committee, Alumni and Parents', 'community'),
        tile('', 'Corporate Video', '学校短片', '', 'video'),
        tile('soon', 'Exam Seating', '考场座位', 'Coming later', 'soon',
          { en: 'Exam Seating', zh: '考场座位', detail: 'Students will find their exam seat here' })),
      el('div', 'today', el('b', '', 'Today ', zh('今日')), 'Planned for later: notices, events and exam seating'),
    ];
  },

  people() {
    return [
      heading('Our People', '教职员'),
      el('div', 'depts', ...DEPARTMENTS.map(d =>
        button('tile' + (d.people.length ? '' : ' soon'), () => go('dept', d),
          zh(d.zh, 'div', 'zh'), el('div', 'en', d.en),
          el('div', 'note', d.people.length ? d.people.length + ' staff' : 'Coming soon'))),
        button('tile find', () => go('classes'), zh('按班级查找', 'div', 'zh'), el('div', 'en', 'Find by Class'),
          el('div', 'note', 'Form and subject teachers'))),
    ];
  },

  classes() {
    return [
      heading('My Class', '我的班级', 'Touch your class to see your teachers'),
      el('div', 'levels', ...LEVELS.map(l => el('div', 'level',
        el('div', 'lname', zh(l.zh, 'div', 'zh'), el('div', '', l.en)),
        el('div', 'cbtns', ...l.classes.map(c => button('cbtn', () => go('myclass', c), c)))))),
    ];
  },

  myclass(c) {
    const info = classInfo(c);
    const subject = s => el('div', 'subj', s, SUBJECT_ZH[s] && zh(SUBJECT_ZH[s]));
    const row = ([s, p]) => p
      ? button('row', () => go('person', p), photo(p), el('div', 'txt', subject(s), el('div', 'name', fullName(p))))
      : el('div', 'row none', el('div', 'txt', subject(s), el('div', 'name', 'To be added')));
    return [
      heading('Class ' + c, c + '班', info.sample ? 'Sample teachers for this preview' : ''),
      el('div', 'klass',
        el('div', 'form', el('h2', '', 'Form Teachers', zh('班主任')), ...info.form.map(p => card(p, () => go('person', p)))),
        el('div', 'subjects', el('h2', '', 'Subject Teachers', zh('科任老师')), el('div', 'srows', ...info.subjects.map(row)))),
    ];
  },

  community() {
    const tile = (en, chinese, note, name, arg) =>
      button('tile', () => go(name, arg), el('div', 'cpic', 'Group photo'), zh(chinese, 'div', 'zh'), el('div', 'en', en), el('div', 'note', note));
    return [
      heading('Our Community', '社区伙伴'),
      el('div', 'community',
        tile('School Advisory Committee', '咨询委员会', GROUPS.sac.people.length + ' members', 'group', 'sac'),
        tile('Alumni Association', '校友会', ALUMNI.sub, 'alumni'),
        tile('Parent Support Group', '家长支援组', GROUPS.psg.people.length + ' members', 'group', 'psg')),
    ];
  },

  soon(x) {
    return [heading(x.en, x.zh), notYet('Coming later', '稍后推出', x.detail)];
  },

  dept(d) {
    if (!d.people.length) return [heading(d.en, d.zh), notYet('Coming soon', '即将推出', 'Staff details for this page are still to be added')];
    return [heading(d.en, d.zh), peopleGrid(STAFF[d.id], p => go('person', p))];
  },

  person(p) {
    const team = STAFF[p.dept.id], at = team.indexOf(p);
    const show = o => { here().arg = o; render(); };  // stays one step from where they came, for Back
    usePager(at, team.length, step => show(team[at + step]));
    const others = team.filter(o => o !== p);
    const grid = el('div', 'cgrid', ...others.map(o =>
      button('row', () => show(o), photo(o), el('div', 'txt', el('div', 'name', fullName(o)), el('div', 'role', o.role)))));
    const roomy = others.length <= 4;  // a small team: one row of colleagues, a larger profile
    grid.style.gridTemplateRows = `repeat(${roomy ? 1 : Math.max(4, Math.ceil(others.length / 4))}, 1fr)`;
    return [
      el('div', 'person' + (roomy ? ' roomy' : ''), photo(p), el('div', 'txt',
        el('div', '', el('h1', '', fullName(p)), el('div', 'role', p.role), el('div', 'dept', p.dept.en + ' ', zh(p.dept.zh))),
        p.quote && el('blockquote', '', p.quote, p.by && el('cite', '', p.by)))),
      ...(others.length ? [el('div', 'colleagues', el('h2', '', 'Also in ' + p.dept.en, zh(p.dept.zh)), grid)] : []),
    ];
  },

  directory(letter) {
    const place = here();
    const pick = l => { place.arg = l; place.page = 0; render(); };
    const found = letter ? DIRECTORY.filter(p => hasLetter(p, letter)) : DIRECTORY;
    const row = p => {
      const name = el('div', 'name', p.title);
      for (const w of p.name.split(' ')) name.append(' ', letter && underLetter(w, letter) ? el('b', '', w) : w);
      return button('row', () => go('person', p), photo(p), el('div', 'txt', name, el('div', 'role', p.dept.en)));
    };
    const letters = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(l => {
      const b = button(l === letter ? 'on' : '', () => pick(l), l);
      b.disabled = !DIRECTORY.some(p => hasLetter(p, l));
      return b;
    });
    return [
      heading('Staff Directory', '教职员名录', 'Choose a letter from any part of the name'),
      el('div', 'rows', ...onePage(found, DIRECTORY_PAGE).map(row)),
      el('div', 'letters', button(letter ? '' : 'on', () => pick(undefined), 'All ', zh('全部')), ...letters),
    ];
  },

  group(id) {
    const g = GROUPS[id];
    return [heading(g.en, g.zh), peopleGrid(g.people.map(p => toPerson(p)))];
  },

  alumni() {
    const list = el('div', 'list');
    for (const [label, people] of ALUMNI.rows) {
      list.append(el('h2', '', label), ...people.map(([name, role]) => el('div', '', name, el('span', '', role))));
    }
    return [heading(ALUMNI.en, ALUMNI.zh, ALUMNI.sub),
      el('div', 'alumni', el('div', 'frame', 'Group photo', el('small', '', 'To be added')), list)];
  },

  map(selected) {
    const pick = id => { here().arg = id; render(); };
    const svg = mapDrawing();
    for (const p of PLACES) {
      const pin = svgEl('g', { class: 'pin' + (p.id === selected ? ' sel' : ''), transform: `translate(${p.pin[0]} ${p.pin[1]})` });
      pin.append(svgEl('circle', { class: 'hit', cx: 0, cy: -22, r: 30 }),
        svgEl('path', { class: 'drop', d: 'M0,0 C-8,-11 -13,-17 -13,-25 A13,13 0 1 1 13,-25 C13,-17 8,-11 0,0 Z' }),
        svgEl('circle', { class: 'hole', cx: 0, cy: -25, r: 5 }));
      pin.addEventListener('click', () => pick(p.id));
      svg.append(pin);
    }
    const here_ = PLACES.find(p => p.id === MAP_HERE);
    if (here_) {
      // A box in open space, joined to the pin by a short line
      const [px, py] = here_.pin, [bx, by] = MAP_HERE_AT, mark = svgEl('g', { class: 'here' });
      const en = svgEl('text', { x: bx + 14, y: by + 27 }), zhText = svgEl('text', { x: bx + 14, y: by + 53, class: 'zh' });
      en.textContent = 'You are here'; zhText.textContent = '您在这里';
      mark.append(svgEl('path', { class: 'link', d: `M${bx + 140} ${by + 32}L${px} ${py + 2}` }),
        svgEl('circle', { class: 'dot', cx: px, cy: py + 2, r: 6 }),
        svgEl('rect', { x: bx, y: by, width: 140, height: 66, rx: 10 }), en, zhText);
      svg.insertBefore(mark, svg.querySelector('.pin'));  // under the pins, so the pin stays easy to tap
    }
    const list = el('div', 'places', ...PLACES.map(p => button('place' + (p.id === selected ? ' sel' : ''), () => pick(p.id),
      el('div', 'pname', p.en, zh(p.zh)),
      p.id === selected && el('div', 'pinfo', ...(p.lines.length ? p.lines : ['Details to be added']).map(t => el('div', '', t))))));
    return [heading('Campus Map', '校园地图', 'Touch a pin or a place'), el('div', 'campus', el('div', 'mapbox', svg), list)];
  },

  video() {
    // Plays corporate-video.mp4 from this folder, if it is there.
    const box = el('div', 'player'), v = el('video');
    v.autoplay = v.playsInline = v.disablePictureInPicture = true;
    v.onclick = () => (v.paused ? v.play() : v.pause());
    v.onended = back;
    v.onerror = () => box.replaceChildren(notYet('Corporate Video', '学校短片', 'The video file is still to be added'));
    v.src = 'corporate-video.mp4';
    box.append(v);
    return [heading('Corporate Video', '学校短片'), box];
  },
};

// ---- Campus map ----
function svgEl(tag, attrs = {}) {
  const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
}
function mapDrawing() {
  const svg = svgEl('svg', { viewBox: '0 0 1000 560', 'aria-label': 'Campus map' });
  svg.innerHTML = MAP_DRAWING;  // our own drawing from map.js, never fetched text
  return svg;
}
function mapTile() {
  const t = button('tile map-tile', () => go('map'), el('div', 'mini', mapDrawing()),
    zh('校园地图', 'div', 'zh'), el('div', 'en', 'Campus Map'), el('div', 'note', 'Find your way around'));
  return t;
}

function school() {
  const img = el('img');
  img.src = 'crest.jpg';
  img.alt = '';
  return el('div', 'school', img, el('div', '', 'Nan Hua High School', zh('南华中学')));
}
function clock() {
  const now = new Date(), tz = { timeZone: 'Asia/Singapore' };
  return el('div', 'clock', now.toLocaleTimeString('en-SG', { ...tz, hour: 'numeric', minute: '2-digit' }),
    el('small', '', now.toLocaleDateString('en-SG', { ...tz, weekday: 'long', day: 'numeric', month: 'long' })));
}

let shown = '';
function render() {
  const place = here() || { name: 'welcome' };
  const screen = $('screen');
  const oldVideo = document.querySelector('video');
  if (oldVideo) { oldVideo.onended = oldVideo.onerror = null; oldVideo.pause(); }
  pager = null;
  screen.replaceChildren(...SCREENS[place.name](place.arg));
  screen.className = 's-' + place.name;  // e.g. s-home, so it can't clash with other class names
  // Fade only when the screen changes, not when turning a page or choosing a letter.
  if (shown !== place.name) { void screen.offsetWidth; screen.classList.add('in'); }
  shown = place.name;

  $('nav').hidden = places.length < 2;
  $('pager').hidden = !pager;
  if (pager) {
    $('count').textContent = `${pager.at + 1} / ${pager.total}`;
    $('prev').disabled = pager.at === 0;
    $('next').disabled = pager.at === pager.total - 1;
  }
}

$('back').onclick = back;
$('home').onclick = home;
$('prev').onclick = () => pager.move(-1);
$('next').onclick = () => pager.move(1);

// ---- Nobody there: ask, then go back to Welcome ----
let lastTouch = Date.now();
const touched = () => { lastTouch = Date.now(); };
addEventListener('pointerdown', touched, true);
addEventListener('keydown', touched, true);
$('idle').onclick = () => { touched(); $('idle').hidden = true; };
setInterval(() => {
  const video = document.querySelector('video');
  if (!places.length || (video && !video.paused)) touched();
  const left = Math.ceil(IDLE_SECONDS - (Date.now() - lastTouch) / 1000);
  // Once shown, the question stays until it is tapped, so that tap can't press a button behind it.
  if (left <= 0) { $('idle').hidden = true; welcome(); }
  else if (left <= WARN_SECONDS) { $('idle').hidden = false; $('left').textContent = left; }
}, 250);

// Keep the Home clock right
setInterval(() => { const c = document.querySelector('.clock'); if (c) c.replaceWith(clock()); }, 5000);

// ---- Fit the stage to the window, and block long-press menus ----
function fit() {
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  $('stage').style.transform = `translate(${(innerWidth - 1920 * s) / 2}px, ${(innerHeight - 1080 * s) / 2}px) scale(${s})`;
}
fit();
addEventListener('resize', fit);
addEventListener('contextmenu', e => e.preventDefault());

render();
