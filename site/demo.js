'use strict';
// A working copy of the launcher's screens for the page: the same layout, words and focus as on the TV.
// Its apps are only examples. page.js calls Demo.set() with the version and the contacts, and
// Demo.speak() with the page's language. A language chosen on the TV changes the TV alone.
const Demo = (() => {
  const ICONS = {
    tv: 'M4,8h16v11h-16z M8.5,3.5l3.5,4.5l3.5,-4.5', apps: 'M4.5,4.5h5v5h-5z M14.5,4.5h5v5h-5z M4.5,14.5h5v5h-5z M14.5,14.5h5v5h-5z',
    store: 'M12,4v10 M8,10.5l4,4l4,-4 M4.5,16v2.5a1.5,1.5 0,0 0,1.5 1.5h12a1.5,1.5 0,0 0,1.5 -1.5V16',
    settings: 'M4,7h9 M17,7h3 M4,17h3 M11,17h9 M15,5a2,2 0,1 1,0 4a2,2 0,1 1,0 -4 M9,15a2,2 0,1 1,0 4a2,2 0,1 1,0 -4', contact: 'M4.5,19.5l1.1,-3.6a8,8 0,1 1,2.9 2.7z',
    add: 'M12,5v14 M5,12h14', remove: 'M5,12h14', move: 'M8,8l-4,4l4,4 M16,8l4,4l-4,4 M4,12h16', open: 'M8,5.5l10,6.5l-10,6.5z', home: 'M4.5,11l7.5,-6.5l7.5,6.5 M6.5,9.5v10h11v-10',
    language: 'M12,3.5a8.5,8.5 0,1 1,0 17a8.5,8.5 0,1 1,0 -17 M3.5,12h17 M12,3.5c-5,5 -5,12 0,17 M12,3.5c5,5 5,12 0,17', update: 'M19.5,12a7.5,7.5 0,1 1,-2.3 -5.4 M19.5,4v4h-4',
    people: 'M9,11a3.5,3.5 0,1 0,0 -7a3.5,3.5 0,0 0,0 7z M2.5,20a6.5,6.5 0,0 1,13 0 M16,4.3a3.5,3.5 0,0 1,0 6.4 M18.3,14.5a6.5,6.5 0,0 1,3.2 5.5',
    films: 'M12,3.5a8.5,8.5 0,1 1,0 17a8.5,8.5 0,1 1,0 -17 M10,8.5l5.5,3.5l-5.5,3.5z', photos: 'M4,8h3.5l1.5,-2.5h6l1.5,2.5h3.5v11h-16z M12,10a3.3,3.3 0,1 1,0 6.6a3.3,3.3 0,1 1,0 -6.6',
    music: 'M9.5,17.5v-12l9,-2v12 M9.5,17.5a2.7,2.7 0,1 1,-5.4 0a2.7,2.7 0,1 1,5.4 0 M18.5,15.5a2.7,2.7 0,1 1,-5.4 0a2.7,2.7 0,1 1,5.4 0',
    news: 'M4,5h13v14h-13z M17,9h3v8a2,2 0,0 1,-3 1 M7,9h7 M7,12.5h7 M7,16h4', sport: 'M12,3.5a8.5,8.5 0,1 1,0 17a8.5,8.5 0,1 1,0 -17 M12,8l3.8,2.8l-1.5,4.4h-4.6l-1.5,-4.4z M12,3.5v4.5 M15.8,10.8l4.4,-1.4 M14.3,15.2l2.7,3.7 M9.7,15.2l-2.7,3.7 M8.2,10.8l-4.4,-1.4',
    kids: 'M12,3.5a8.5,8.5 0,1 1,0 17a8.5,8.5 0,1 1,0 -17 M9,10v.01 M15,10v.01 M8.5,14a4.2,4.2 0,0 0,7 0', games: 'M7.5,7.5h9a4.5,4.5 0,0 1,4.4 5.4l-.7,3a2.3,2.3 0,0 1,-4 .9l-1.7,-2.3h-5l-1.7,2.3a2.3,2.3 0,0 1,-4 -.9l-.7,-3a4.5,4.5 0,0 1,4.4 -5.4z M8,10v3 M6.5,11.5h3 M15.5,11.5v.01',
    radio: 'M4,9h16v10h-16z M7,9l9,-5 M8.5,11.5a2.5,2.5 0,1 1,0 5a2.5,2.5 0,1 1,0 -5 M14,12.5h3.5 M14,15.5h3.5'
  };
  const SOLID = {
    gear: 'M19.14,12.94c0.04,-0.3 0.06,-0.61 0.06,-0.94c0,-0.32 -0.02,-0.64 -0.07,-0.94l2.03,-1.58c0.18,-0.14 0.23,-0.41 0.12,-0.61l-1.92,-3.32c-0.12,-0.22 -0.37,-0.29 -0.59,-0.22l-2.39,0.96c-0.5,-0.38 -1.03,-0.7 -1.62,-0.94L14.4,2.81c-0.04,-0.24 -0.24,-0.41 -0.48,-0.41h-3.84c-0.24,0 -0.43,0.17 -0.47,0.41L9.25,5.35C8.66,5.59 8.12,5.92 7.63,6.29L5.24,5.33c-0.22,-0.08 -0.47,0 -0.59,0.22L2.74,8.87C2.62,9.08 2.66,9.34 2.86,9.48l2.03,1.58C4.84,11.36 4.8,11.69 4.8,12s0.02,0.64 0.07,0.94l-2.03,1.58c-0.18,0.14 -0.23,0.41 -0.12,0.61l1.92,3.32c0.12,0.22 0.37,0.29 0.59,0.22l2.39,-0.96c0.5,0.38 1.03,0.7 1.62,0.94l0.36,2.54c0.05,0.24 0.24,0.41 0.48,0.41h3.84c0.24,0 0.44,-0.17 0.47,-0.41l0.36,-2.54c0.59,-0.24 1.13,-0.56 1.62,-0.94l2.39,0.96c0.22,0.08 0.47,0 0.59,-0.22l1.92,-3.32c0.12,-0.22 0.07,-0.47 -0.12,-0.61L19.14,12.94zM12,15.6c-1.98,0 -3.6,-1.62 -3.6,-3.6s1.62,-3.6 3.6,-3.6s3.6,1.62 3.6,3.6S13.98,15.6 12,15.6z',
    wifi: 'M1,9l2,2c4.97,-4.97 13.03,-4.97 18,0l2,-2C16.93,2.93 7.08,2.93 1,9zM9,17l3,3 3,-3c-1.65,-1.66 -4.34,-1.66 -6,0zM5,13l2,2c2.76,-2.76 7.24,-2.76 10,0l2,-2C15.14,9.14 8.87,9.14 5,13z'
  };
  const COLORS = {live: '#d7a019', films: '#2f7de1', music: '#19a58f', photos: '#c98a2b', news: '#c2483f', sport: '#3f9b45', kids: '#c2589f', games: '#7a5be0', radio: '#4b7f99'};
  const WORDS = {
    ar: {live: 'البث المباشر', films: 'أفلام', music: 'موسيقى', photos: 'صور', news: 'أخبار', sport: 'رياضة', kids: 'أطفال', games: 'ألعاب', radio: 'راديو',
      eyebrow: 'تلفازك', favorite: 'تطبيق مفضل', hint: '\u200FOK للفتح  ·  اضغط مطولًا للخيارات', add: 'أضف تطبيقًا', addInfo: 'ليبقى هنا قريبًا منك', apps: 'كل التطبيقات', appsInfo: 'كل ما هو مثبّت على هذا التلفاز', appsHint: 'اضغط مطولًا على أي تطبيق للخيارات',
      store: 'متجر التطبيقات', storeInfo: 'تطبيقات اختارتها لك إلكتروسات', settings: 'الإعدادات', settingsInfo: 'اللغة وتطبيق التلفاز والتحديثات', contact: 'تواصل معنا', contactInfo: 'امسح الرمز وتواصل مع إلكتروسات من هاتفك',
      scan: 'امسح الرمز بهاتفك', scanInfo: 'افتح كاميرا هاتفك ووجّهها إلى الرمز.', noContact: 'لا توجد وسائل تواصل بعد', gear: 'إعدادات التلفاز', gearInfo: 'الواي فاي والصوت والصورة والحسابات', install: 'تثبيت', open: 'فتح', example: 'تطبيق للتجربة', installed: 'مثبّت', cancel: 'اضغط مطولًا للإلغاء',
      pickTv: 'اختر تطبيق التلفاز', pickFavorite: 'أضف إلى الشاشة الرئيسية', pickHint: 'اضغط OK للفتح', move: 'تغيير المكان', moveHint: 'حرّكه بـ ◀ ▶ ثم اضغط OK', remove: 'إزالة من الرئيسية', addHome: 'إضافة إلى الرئيسية', useTv: 'اجعله تطبيق التلفاز', changeTv: 'تغيير تطبيق التلفاز',
      language: 'اللغة', phone: 'الهاتف', website: 'الموقع', email: 'البريد الإلكتروني', name: 'العربية', tvApp: 'تطبيق التلفاز', start: 'البدء بإلكتروسات', startInfo: 'لتظهر هذه الشاشة عند تشغيل التلفاز أو الضغط على زر الرئيسية', on: 'مفعّل', off: 'اضغط OK للتفعيل', updates: 'تحديث إلكتروسات', version: 'الإصدار {0}', check: 'تحقق الآن', checking: 'جارٍ التحقق…', current: 'محدَّث',
      opened: 'هنا يفتح التطبيق على تلفازك. اضغط زر الرجوع.', openedTv: 'هنا تفتح إعدادات تلفازك. اضغط زر الرجوع.'},
    fr: {live: 'TV en direct', films: 'Films', music: 'Musique', photos: 'Photos', news: 'Infos', sport: 'Sport', kids: 'Enfants', games: 'Jeux', radio: 'Radio',
      eyebrow: 'Votre TV', favorite: 'App favorite', hint: 'OK pour ouvrir  ·  OK maintenu pour les options', add: 'Ajouter une app', addInfo: 'Pour la garder à portée de main', apps: 'Toutes les apps', appsInfo: 'Tout ce qui est installé sur cette TV', appsHint: 'Maintenez OK sur une app pour les options',
      store: 'Boutique d’apps', storeInfo: 'Des apps choisies pour vous par Electro-Sat', settings: 'Réglages', settingsInfo: 'Langue, app TV et mises à jour', contact: 'Nous contacter', contactInfo: 'Scannez un code et joignez Electro-Sat depuis votre téléphone',
      scan: 'Scannez avec votre téléphone', scanInfo: 'Ouvrez l’appareil photo du téléphone et visez le code.', noContact: 'Aucun contact pour le moment', gear: 'Réglages de la TV', gearInfo: 'Wi-Fi, son, image et comptes', install: 'Installer', open: 'Ouvrir', example: 'App d’exemple', installed: 'Installée', cancel: 'OK maintenu pour annuler',
      pickTv: 'Choisir l’app TV', pickFavorite: 'Ajouter à l’accueil', pickHint: 'Appuyez sur OK pour ouvrir', move: 'Déplacer', moveHint: '◀ ▶ pour déplacer, puis OK', remove: 'Retirer de l’accueil', addHome: 'Ajouter à l’accueil', useTv: 'Utiliser comme app TV', changeTv: 'Changer l’app TV',
      language: 'Langue', phone: 'Téléphone', website: 'Site web', email: 'E-mail', name: 'Français', tvApp: 'App TV', start: 'Démarrer sur Electro-Sat', startInfo: 'Afficher cet écran au démarrage ou avec la touche Accueil', on: 'Activé', off: 'Appuyez sur OK pour activer', updates: 'Mise à jour d’Electro-Sat', version: 'Version {0}', check: 'Vérifier', checking: 'Vérification…', current: 'À jour',
      opened: 'L’app s’ouvre ici sur votre TV. Appuyez sur Retour.', openedTv: 'Les réglages de votre TV s’ouvrent ici. Appuyez sur Retour.'},
    en: {live: 'Live TV', films: 'Films', music: 'Music', photos: 'Photos', news: 'News', sport: 'Sport', kids: 'Kids', games: 'Games', radio: 'Radio',
      eyebrow: 'Your TV', favorite: 'Favourite app', hint: 'OK to open  ·  hold OK for options', add: 'Add an app', addInfo: 'Keep it here, one press away', apps: 'All apps', appsInfo: 'Everything installed on this TV', appsHint: 'Hold OK on an app for options',
      store: 'App store', storeInfo: 'Apps chosen for you by Electro-Sat', settings: 'Settings', settingsInfo: 'Language, TV app and updates', contact: 'Contact us', contactInfo: 'Scan a code and reach Electro-Sat from your phone',
      scan: 'Scan with your phone', scanInfo: 'Open your phone’s camera and point it at the code.', noContact: 'No contact details yet', gear: 'TV settings', gearInfo: 'Wi-Fi, sound, picture and accounts', install: 'Install', open: 'Open', example: 'Example app', installed: 'Installed', cancel: 'Hold OK to cancel',
      pickTv: 'Choose the TV app', pickFavorite: 'Add to the home screen', pickHint: 'Press OK to open', move: 'Move', moveHint: '◀ ▶ to move, then OK', remove: 'Remove from home', addHome: 'Add to home', useTv: 'Use as TV app', changeTv: 'Change TV app',
      language: 'Language', phone: 'Phone', website: 'Website', email: 'Email', name: 'English', tvApp: 'TV app', start: 'Start with Electro-Sat', startInfo: 'Show this screen when the TV turns on or Home is pressed', on: 'On', off: 'Press OK to turn on', updates: 'Electro-Sat update', version: 'Version {0}', check: 'Check now', checking: 'Checking…', current: 'Up to date',
      opened: 'The app opens here on your TV. Press Back.', openedTv: 'Your TV’s settings open here. Press Back.'}
  };
  const box = document.getElementById('screen'), said = document.getElementById('said'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t = WORDS.en, language = 'en', version = '', contacts = [];
  let installed = ['live', 'films', 'music', 'photos', 'news'], favorites = ['films', 'music', 'photos'], tvApp = 'live', starts = false, checked = '';
  const SHOP = ['sport', 'kids', 'games', 'radio'], loading = {};
  let stack = [{page: 'home', key: 'tv'}], items = [], now = null, moving = '', used = false, dockKey = 'tv';
  const top = () => stack[stack.length - 1];
  const nameOf = contact => contact.name || t[contact.type];

  function el(tag, className, ...children) { const node = document.createElement(tag); node.className = className; node.append(...children); return node; }
  function icon(name) {
    const make = tag => document.createElementNS('http://www.w3.org/2000/svg', tag), svg = make('svg'), path = make('path');
    svg.setAttribute('viewBox', '0 0 24 24'); path.setAttribute('d', SOLID[name] || ICONS[name] || ICONS.tv);
    if (SOLID[name]) svg.setAttribute('class', 'solid');
    svg.append(path);
    return svg;
  }
  const iconOf = app => icon(app === 'live' ? 'tv' : app);
  const tint = (node, color) => { node.style.setProperty('--c', color); return node; };

  /* ---------- one thing the remote can reach ---------- */
  function item(node, key, {act = () => {}, hold, focus, say}) {
    node.classList.add('f');
    items.push({node, key, act, hold: hold || act, focus, say});
    return node;
  }
  function focus(target, quiet) {
    if (!target) return;
    if (now) now.node.classList.remove('on');
    now = target; top().key = target.key;
    now.node.classList.add('on');
    if (top().page === 'home' && now.node.closest('.d-dock')) dockKey = now.key;
    const frame = now.node.closest('.d-scroll');
    if (frame) { // only the TV scrolls, never the page
      const a = now.node.getBoundingClientRect(), b = frame.getBoundingClientRect(), space = b.width * .05;
      if (a.left < b.left + space) frame.scrollLeft += a.left - b.left - space; else if (a.right > b.right - space) frame.scrollLeft += a.right - b.right + space;
      if (a.top < b.top + space / 2) frame.scrollTop += a.top - b.top - space / 2; else if (a.bottom > b.bottom - space) frame.scrollTop += a.bottom - b.bottom + space;
    }
    if (now.focus) now.focus();
    said.setAttribute('aria-live', quiet ? 'off' : 'polite'); // the words under the TV are read aloud only when somebody moves
    said.textContent = now.say();
  }
  function step(direction) {
    if (!now) return;
    if (moving) { shift(direction); return; }
    if (top().page === 'home' && now.key === 'gear') { if (direction === 'down') focus(items.find(i => i.key === dockKey)); return; }
    if (top().page === 'home' && direction === 'up' && now.node.closest('.d-dock')) { focus(items.find(i => i.key === 'gear')); return; }
    const a = now.node.getBoundingClientRect(), across = direction === 'left' || direction === 'right';
    let best = null, least = Infinity;
    for (const one of items) {
      if (one === now) continue;
      const b = one.node.getBoundingClientRect();
      const ahead = direction === 'left' ? a.left - b.right : direction === 'right' ? b.left - a.right : direction === 'up' ? a.top - b.bottom : b.top - a.bottom;
      if (ahead < -4) continue;
      const beside = across ? Math.max(0, b.top - a.bottom + 1, a.top - b.bottom + 1) : Math.max(0, b.left - a.right, a.left - b.right);
      if (across && beside) continue;
      const cost = ahead + beside * 3 + (across ? 0 : Math.abs(a.left + a.width / 2 - b.left - b.width / 2) * .2);
      if (cost < least) { least = cost; best = one; }
    }
    focus(best);
  }
  function shift(direction) {
    if (direction !== 'left' && direction !== 'right') return;
    const from = favorites.indexOf(moving), to = from + ((direction === 'right') === (language !== 'ar') ? 1 : -1);
    if (to < 0 || to >= favorites.length) return;
    favorites.splice(to, 0, favorites.splice(from, 1)[0]);
    draw();
  }
  const go = (page, more = {}) => { stack.push({page, key: '', ...more}); draw(); };
  function back() {
    if (moving) { moving = ''; draw(); return; }
    if (stack.length > 1) { stack.pop(); draw(); }
  }
  function press() { if (moving) { moving = ''; draw(); } else if (now) now.act(); }
  function hold() { if (moving) press(); else if (now) now.hold(); }

  /* ---------- the screens ---------- */
  const launch = app => go('app', {app});
  function tile(app, act, options) {
    const node = tint(el('div', 'd-tile', iconOf(app), el('b', '', t[app])), COLORS[app]);
    return item(node, app, {act, hold: options, say: () => t[app] + '. ' + (moving ? t.moveHint : t.hint)});
  }
  function drawHome(screen) {
    const eyebrow = el('p', 'd-eyebrow'), title = el('p', 'd-title'), hint = el('p', 'd-hint'), art = el('div', 'd-art'), stage = el('div', 'd-stage');
    const describe = (above, name, detail, picture, color) => () => {
      eyebrow.textContent = above; title.textContent = name; hint.textContent = detail; art.replaceChildren(picture());
      tint(stage, color);
      if (!still) { stage.classList.remove('pulse'); art.classList.remove('new'); void art.offsetWidth; stage.classList.add('pulse'); art.classList.add('new'); }
    };
    const logo = el('img', ''); logo.src = 'logo.png'; logo.alt = '';
    const date = el('span', 'd-date', new Date().toLocaleDateString({ar: 'ar-TN', fr: 'fr-FR', en: 'en-GB'}[language], {weekday: 'long', day: 'numeric', month: 'long'}));
    const gear = item(el('div', 'd-gear', icon('gear')), 'gear', {act: () => go('app', {app: 'gear'}), focus: describe('', t.gear, t.gearInfo, () => icon('gear'), '#3a4b6b'), say: () => `${t.gear}. ${t.gearInfo}`});
    const clock = el('div', 'd-clock', el('b', '', new Date().toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'})), gear);
    clock.dir = 'ltr';
    const dock = el('div', 'd-dock d-scroll');
    const tv = el('div', 'd-tv', icon('tv'), el('div', '', el('span', '', t.eyebrow), el('b', '', t[tvApp])));
    dock.append(item(tv, 'tv', {act: () => launch(tvApp), hold: () => go('options', {app: tvApp, tv: true}), focus: describe(t.eyebrow, t[tvApp], t.hint, () => iconOf(tvApp), COLORS[tvApp]), say: () => `${t.eyebrow}: ${t[tvApp]}. ${t.hint}`}));
    for (const app of favorites) {
      dock.append(tile(app, () => launch(app), () => go('options', {app})));
      items[items.length - 1].focus = describe(moving === app ? t.move : t.favorite, t[app], moving === app ? t.moveHint : t.hint, () => iconOf(app), COLORS[app]);
    }
    dock.append(item(el('div', 'd-tile d-add', icon('add'), el('b', '', t.add)), 'add', {act: () => go('apps', {pick: 'favorite'}), focus: describe('', t.add, t.addInfo, () => icon('add'), '#3a4b6b'), say: () => `${t.add}. ${t.addInfo}`}));
    const places = el('div', 'd-places d-scroll');
    for (const page of ['apps', 'store', 'settings', 'contact']) {
      if (page === 'contact' && !contacts.length) continue;
      places.append(item(el('div', 'd-place', icon(page), el('b', '', t[page])), page, {act: () => go(page), focus: describe('', t[page], t[page + 'Info'], () => icon(page), '#3a4b6b'), say: () => `${t[page]}. ${t[page + 'Info']}`}));
    }
    screen.append(stage, el('div', 'd-top', logo, icon('wifi'), date, clock), el('div', 'd-middle', el('div', 'd-copy', eyebrow, title, hint), art), dock, places);
  }
  function pageOf(screen, title, detail, className) {
    const body = el('div', 'd-body d-scroll ' + className);
    screen.append(el('div', 'd-head', el('p', 'd-h', title), el('p', 'd-hint', detail)), body);
    return body;
  }
  function drawApps(screen, {pick}) {
    const body = pageOf(screen, pick === 'tv' ? t.pickTv : pick ? t.pickFavorite : t.apps, pick ? t.pickHint : t.appsHint, 'd-grid');
    for (const app of installed) {
      if (pick === 'favorite' && favorites.includes(app)) continue;
      const choose = () => { if (pick === 'tv') tvApp = app; else { favorites.push(app); stack[0].key = app; } back(); };
      body.append(tile(app, pick ? choose : () => launch(app), pick ? choose : () => go('options', {app})));
    }
    if (!body.children.length) body.append(item(el('p', 'd-hint', '—'), 'none', {say: () => t.pickFavorite}));
  }
  function drawStore(screen) {
    const body = pageOf(screen, t.store, t.storeInfo, 'd-shop');
    for (const app of SHOP) {
      const bar = el('i', 'd-bar'), button = el('b', 'd-get'), about = el('small', '');
      const card = tint(el('div', 'd-card', bar, el('span', 'd-icon', iconOf(app)), el('div', '', el('b', '', t[app]), about), button), COLORS[app]);
      const show = () => {
        const busy = app in loading, has = installed.includes(app);
        bar.style.width = busy ? loading[app] + '%' : '0'; about.textContent = busy ? t.cancel : has ? t.installed : t.example;
        button.textContent = busy ? loading[app] + '%' : has ? t.open : t.install; button.classList.toggle('calm', busy || has);
      };
      const act = () => {
        if (installed.includes(app)) { launch(app); return; }
        if (app in loading) return;
        loading[app] = 0; show();
        const timer = setInterval(() => {
          if (!(app in loading)) { clearInterval(timer); return; }
          loading[app] = Math.min(100, loading[app] + 4 + Math.round(Math.random() * 9));
          if (loading[app] === 100) { clearInterval(timer); delete loading[app]; installed.push(app); if (now && now.key === app && top().page === 'store') said.textContent = `${t[app]}. ${t.installed}`; }
          if (top().page === 'store') refresh[app]();
        }, 110);
      };
      refresh[app] = show; show();
      body.append(item(card, app, {act, hold: () => { if (app in loading) { delete loading[app]; show(); } else act(); }, say: () => `${t[app]}. ${button.textContent}`}));
    }
  }
  const refresh = {};
  function drawSettings(screen) {
    const body = pageOf(screen, t.settings, t.settingsInfo, 'd-list');
    const row = (key, picture, label, detail, value, act, call) => {
      const end = el('span', call ? 'call' : '', value), copy = el('div', '', el('b', '', label));
      if (detail) copy.append(el('small', '', detail));
      body.append(item(el('div', 'd-row', icon(picture), copy, end), key, {act, say: () => `${label}. ${value}`}));
    };
    row('language', 'language', t.language, '', t.name, () => go('languages', {key: language}));
    row('tvapp', 'tv', t.tvApp, '', t[tvApp], () => go('apps', {pick: 'tv'}));
    row('start', 'home', t.start, t.startInfo, starts ? t.on : t.off, () => { starts = !starts; draw(); }, !starts);
    row('updates', 'update', t.updates, version && t.version.replace('{0}', version), checked ? t[checked] : t.check, () => {
      if (checked === 'checking') return;
      checked = 'checking'; draw();
      setTimeout(() => { checked = 'current'; if (top().page === 'settings') draw(); }, 900);
    });
  }
  function drawContact(screen) {
    const body = pageOf(screen, t.contact, t.contactInfo, 'd-contact'), code = el('div', 'd-code'), list = el('div', 'd-list', el('p', 'd-scan', t.scan), el('p', 'd-hint', t.scanInfo));
    for (const contact of contacts) {
      const value = el('b', '', contact.shown); value.dir = 'ltr';
      const show = () => code.replaceChildren(qr(contact.href));
      list.append(item(el('div', 'd-row', icon({website: 'language', facebook: 'people', instagram: 'photos', tiktok: 'films', youtube: 'films'}[contact.type] || 'contact'), el('div', '', el('small', '', nameOf(contact)), value)), contact.href, {act: show, focus: show, say: () => `${nameOf(contact)}. ${contact.shown}`}));
    }
    body.append(code, list);
  }
  function drawOptions(screen, {app, tv}) {
    const list = el('div', 'd-options');
    const row = (key, picture, label, act) => list.append(item(el('div', 'd-row', icon(picture), el('b', '', label)), key, {act: () => { stack.pop(); act(); }, say: () => label}));
    row('open', 'open', t.open, () => launch(app));
    if (tv) row('change', 'tv', t.changeTv, () => go('apps', {pick: 'tv'}));
    else {
      const home = top(), onHome = stack[stack.length - 2].page === 'home', mine = favorites.includes(app);
      if (mine && onHome && favorites.length > 1) row('move', 'move', t.move, () => { moving = app; draw(); });
      if (mine) row('remove', 'remove', t.remove, () => { favorites = favorites.filter(one => one !== app); draw(); });
      else row('add', 'add', t.addHome, () => { favorites.push(app); draw(); });
      if (home && tvApp !== app) row('usetv', 'tv', t.useTv, () => { tvApp = app; draw(); });
    }
    screen.append(el('div', 'd-shade', el('div', 'd-sheet', tint(el('div', 'd-name', iconOf(app), el('b', '', t[app])), COLORS[app]), list)));
  }
  function drawLanguages(screen) {
    const list = el('div', 'd-options');
    for (const code of Object.keys(WORDS)) {
      const name = WORDS[code].name;
      list.append(item(el('div', 'd-row' + (code === language ? ' chosen' : ''), icon('language'), el('b', '', name)), code, {act: () => { stack.pop(); speak(code); }, say: () => name}));
    }
    screen.append(el('div', 'd-shade', el('div', 'd-sheet', el('div', 'd-name', el('b', '', t.language)), list)));
  }
  function speak(code) {
    language = code; t = WORDS[code];
    for (const node of [box, said]) { node.lang = code; node.dir = code === 'ar' ? 'rtl' : 'ltr'; }
    draw(!used);
  }
  function drawApp(screen, {app}) {
    const gear = app === 'gear', name = gear ? t.gear : t[app], words = gear ? t.openedTv : t.opened;
    screen.append(item(tint(el('div', 'd-app', gear ? icon('gear') : iconOf(app), el('b', '', name), el('p', '', words)), gear ? '#3a4b6b' : COLORS[app]), 'app', {say: () => `${name}. ${words}`}));
  }
  const DRAW = {home: drawHome, apps: drawApps, store: drawStore, settings: drawSettings, contact: drawContact, options: drawOptions, languages: drawLanguages, app: drawApp};
  function draw(quiet) {
    items = []; now = null;
    const {page, key} = top(), screens = [];
    // The options lie over the screen they belong to.
    if (page === 'options' || page === 'languages') { const under = el('div', 'd-screen'); DRAW[stack[stack.length - 2].page](under, stack[stack.length - 2]); screens.push(under); const first = items.find(i => i.key === stack[stack.length - 2].key); if (first && first.focus) first.focus(); items = []; }
    const screen = el('div', 'd-screen s-' + page); screens.push(screen);
    DRAW[page](screen, top());
    box.replaceChildren(...screens);
    focus(items.find(i => i.key === key) || items[0], quiet);
  }

  /* ---------- a QR code, ported from the launcher's QrCode.java (versions 1 to 10, medium correction) ---------- */
  function qr(text) {
    const TOTAL = [0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346], BLOCKS = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5], CHECK = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
    const ALIGN = [[], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
    const bytes = new TextEncoder().encode(text);
    let v = 1; while (v <= 10 && bytes.length + (v < 10 ? 2 : 3) > TOTAL[v] - BLOCKS[v] * CHECK[v]) v++;
    if (v > 10) return el('span', '');
    const blocks = BLOCKS[v], check = CHECK[v], room = TOTAL[v] - blocks * check, data = new Uint8Array(room);
    let bit = 0; const put = (value, bits) => { for (let i = bits - 1; i >= 0; i--, bit++) if (value >> i & 1) data[bit >> 3] |= 128 >> (bit & 7); };
    put(4, 4); put(bytes.length, v < 10 ? 8 : 16); for (const value of bytes) put(value, 8);
    const filledTo = (Math.min(bit + 4, room * 8) + 7) >> 3;
    for (let i = filledTo; i < room; i++) data[i] = (i - filledTo) % 2 ? 0x11 : 0xec;
    const times = (a, b) => { let p = 0; for (let i = 7; i >= 0; i--) { p = p << 1 ^ (p >> 7) * 0x11d; p ^= (b >> i & 1) * a; } return p; };
    const divisor = new Array(check).fill(0); divisor[check - 1] = 1;
    for (let i = 0, root = 1; i < check; i++, root = times(root, 2)) for (let j = 0; j < check; j++) divisor[j] = times(divisor[j], root) ^ (j + 1 < check ? divisor[j + 1] : 0);
    const small = Math.floor(room / blocks), large = room % blocks, parts = [], checks = [];
    for (let i = 0, from = 0; i < blocks; i++) {
      const part = data.slice(from, from += small + (i >= blocks - large ? 1 : 0)), rest = new Array(check).fill(0);
      for (const value of part) { const factor = value ^ rest.shift(); rest.push(0); for (let j = 0; j < check; j++) rest[j] ^= times(divisor[j], factor); }
      parts.push(part); checks.push(rest);
    }
    const out = [];
    for (let i = 0; i <= small; i++) for (const part of parts) if (i < part.length) out.push(part[i]);
    for (let i = 0; i < check; i++) for (const part of checks) out.push(part[i]);
    const size = 17 + 4 * v, dark = Array.from({length: size}, () => new Array(size).fill(false)), fixed = dark.map(row => row.slice());
    const set = (row, column, value) => { dark[row][column] = !!value; fixed[row][column] = true; };
    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    for (const [row, column] of [[3, 3], [3, size - 4], [size - 4, 3]]) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) {
      const far = Math.max(Math.abs(x), Math.abs(y)); if (row + y >= 0 && row + y < size && column + x >= 0 && column + x < size) set(row + y, column + x, far !== 2 && far !== 4);
    }
    for (const row of ALIGN[v]) for (const column of ALIGN[v]) {
      if ((row === 6 && column === 6) || (row === 6 && column === size - 7) || (row === size - 7 && column === 6)) continue;
      for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(row + y, column + x, Math.max(Math.abs(x), Math.abs(y)) !== 1);
    }
    for (let i = 0; i < 15; i++) {
      const value = 0x5412 >> i & 1;
      if (i < 6) set(i, 8, value); else if (i < 8) set(i + 1, 8, value); else if (i === 8) set(8, 7, value); else set(8, 14 - i, value);
      if (i < 8) set(8, size - 1 - i, value); else set(size - 15 + i, 8, value);
    }
    set(size - 8, 8, true);
    if (v >= 7) {
      let rest = v; for (let i = 0; i < 12; i++) rest = rest << 1 ^ (rest >> 11) * 0x1f25;
      for (let i = 0, bits = v << 12 | rest; i < 18; i++) { set(size - 11 + i % 3, Math.floor(i / 3), bits >> i & 1); set(Math.floor(i / 3), size - 11 + i % 3, bits >> i & 1); }
    }
    let at = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let line = 0; line < size; line++) for (let side = 0; side < 2; side++) {
        const row = (right + 1 & 2) === 0 ? size - 1 - line : line, column = right - side;
        if (fixed[row][column]) continue;
        dark[row][column] = !!((at < out.length * 8 && out[at >> 3] >> 7 - (at & 7) & 1) ^ (row + column) % 2 === 0); at++;
      }
    }
    const make = tag => document.createElementNS('http://www.w3.org/2000/svg', tag), svg = make('svg'), path = make('path');
    svg.setAttribute('viewBox', `-3 -3 ${size + 6} ${size + 6}`); svg.setAttribute('shape-rendering', 'crispEdges');
    path.setAttribute('d', dark.map((row, y) => row.map((on, x) => on ? `M${x},${y}h1v1h-1z` : '').join('')).join('')); svg.append(path);
    return svg;
  }

  /* ---------- the remote, the keyboard and the finger ---------- */
  const KEYS = {ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'ok', ' ': 'ok', Escape: 'back', Backspace: 'back', Home: 'home'};
  function send(key) {
    used = true;
    if (key === 'back') back();
    else if (key === 'home') { moving = ''; stack = [{page: 'home', key: 'tv'}]; draw(); }
    else if (key === 'ok') press();
    else step(key);
  }
  // One press is one press, whether it comes from a finger, a mouse or a key: what happens is decided by the
  // press and its release, and the "click" that browsers send afterwards counts only when it came alone.
  let timer = 0, state = '';   // '' (nothing is pressed), 'down' or 'held'
  const down = () => { used = true; clearTimeout(timer); state = 'down'; timer = setTimeout(() => { if (state === 'down') { state = 'held'; hold(); } }, 550); };
  const up = () => { clearTimeout(timer); const short = state === 'down'; state = ''; if (short) press(); };
  const drop = () => { clearTimeout(timer); state = ''; };
  for (const button of document.querySelectorAll('#remote [data-key]')) {
    const key = button.dataset.key, moves = ['up', 'down', 'left', 'right'].includes(key);
    let pressed = -1, last = 0, again = 0;
    const end = () => { clearTimeout(again); clearInterval(again); pressed = -1; last = performance.now(); button.classList.remove('in'); };
    button.addEventListener('pointerdown', event => {
      if (event.button || pressed !== -1) return;
      pressed = event.pointerId; button.classList.add('in');
      if (key === 'ok') { down(); return; }
      send(key);
      if (moves) again = setTimeout(() => { again = setInterval(() => step(key), 170); }, 480); // an arrow that is held keeps moving
    });
    button.addEventListener('pointerup', event => { if (event.pointerId !== pressed) return; end(); if (key === 'ok') up(); });
    for (const lost of ['pointercancel', 'pointerleave']) button.addEventListener(lost, event => { if (event.pointerId !== pressed) return; end(); if (key === 'ok') drop(); });
    button.addEventListener('click', () => { if (pressed === -1 && performance.now() - last > 700) send(key); }); // a keyboard or a screen reader
    button.addEventListener('contextmenu', event => event.preventDefault());
  }
  const keyOf = event => event.ctrlKey || event.metaKey || event.altKey ? '' : KEYS[event.key] || '';
  box.addEventListener('keydown', event => {
    const key = keyOf(event);
    if (!key || (key === 'back' && stack.length === 1 && !moving)) return;
    event.preventDefault();
    if (key !== 'ok') send(key); else if (!event.repeat) down();
  });
  box.addEventListener('keyup', event => { if (keyOf(event) === 'ok' && state) up(); else if (KEYS[event.key] === 'ok') drop(); });
  box.addEventListener('blur', drop);
  // The arrows go on working after a button of the remote was pressed with the mouse.
  document.getElementById('remote').addEventListener('keydown', event => {
    const key = keyOf(event);
    if (!key || key === 'ok' || (key === 'back' && stack.length === 1 && !moving)) return;
    event.preventDefault(); send(key);
  });
  // A finger or the mouse on the TV itself. A finger that slides scrolls the page and presses nothing.
  let touched = null, finger = -1, from = [0, 0];
  box.addEventListener('pointerdown', event => {
    if (event.button || finger !== -1) return;
    touched = items.find(i => i.node.contains(event.target)) || null;
    if (!touched) return;
    finger = event.pointerId; from = [event.clientX, event.clientY];
    if (moving && touched.key !== moving) { moving = ''; draw(); touched = null; return; }
    if (event.pointerType === 'mouse') focus(touched);
    clearTimeout(timer); state = 'down'; used = true;
    const one = touched;
    timer = setTimeout(() => { if (state === 'down') { state = 'held'; focus(items.find(i => i.key === one.key)); hold(); } }, 550);
  });
  const leave = event => { if (event.pointerId !== finger) return; finger = -1; touched = null; drop(); };
  box.addEventListener('pointermove', event => { if (event.pointerId === finger && Math.hypot(event.clientX - from[0], event.clientY - from[1]) > 12 && state === 'down') { drop(); touched = null; } });
  box.addEventListener('pointerup', event => {
    if (event.pointerId !== finger) return;
    const one = touched, short = state === 'down';
    leave(event);
    const target = one && short && items.find(i => i.key === one.key);
    if (target) { focus(target); press(); }
  });
  for (const lost of ['pointercancel', 'pointerleave']) box.addEventListener(lost, leave);
  box.addEventListener('contextmenu', event => event.preventDefault());

  // Until somebody takes the remote, the focus walks along the row by itself.
  let seen = false;
  new IntersectionObserver(entries => { seen = entries[0].isIntersecting; }, {threshold: .5}).observe(box);
  if (!still) setInterval(() => {
    if (used || !seen || document.hidden) return;
    const row = items.filter(i => i.node.closest('.d-dock'));
    focus(row[(row.indexOf(now) + 1) % row.length], true);
  }, 2600);
  setInterval(() => { const clock = box.querySelector('.d-clock b'); if (clock) clock.textContent = new Date().toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'}); }, 20000);

  return {
    speak,
    set(news) { ({version, contacts} = news); if (!contacts.length && top().page === 'contact') stack.pop(); draw(!used); }
  };
})();
