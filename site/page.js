'use strict';
// Arabic is written in index.html. These are the other two languages, by data-t.
const WORDS = {
  fr: {
    try: 'Essayer', demo: 'Essayez-le avant de l’installer', demot: 'Voici une copie qui fonctionne. Utilisez la télécommande, les flèches du clavier, ou touchez la TV.',
    i1: 'Maintenez OK sur une app pour la déplacer ou la retirer.', i2: 'Ouvrez la boutique et installez une app.', i3: 'Dans les réglages, changez la langue et l’app TV.',
    sample: 'Les apps sont ici des exemples. Sur votre TV, ce sont les vôtres.',
    tvlabel: 'Démonstration de l’écran d’accueil. Utilisez les flèches, Entrée et Échap.', back: 'Retour', home: 'Accueil', up: 'Haut', down: 'Bas', left: 'Gauche', right: 'Droite',
    fits: 'Est-il compatible avec votre appareil ?', k1: 'TV sous Android TV ou Google TV', k2: 'Box Android', k3: 'TV Samsung ou LG', k4: 'Je ne sais pas',
    v1: 'Oui', r1: 'Il faut Android 8.0 ou plus récent, indiqué dans les paramètres sous « À propos ». Certains appareils Google TV ne permettent pas de changer d’écran d’accueil : vous y ouvrez Electro-Sat comme une application ordinaire.',
    v2: 'Oui', r2: 'Il faut Android 8.0 ou plus récent. La version est indiquée dans les paramètres de la box, sous « À propos ».',
    v3: 'Pas directement', r3: 'Ces TV n’utilisent pas Android. Branchez une box Android sur la prise HDMI et installez Electro-Sat sur la box.',
    v4: 'Cherchez Google Play', r4: 'Si Google Play figure parmi les applications de la TV ou de la box, l’appareil est sous Android et Electro-Sat peut s’y installer à partir d’Android 8.0.',
    h5: 'Un message de Google Play Protect apparaît', h5t: 'Il s’affiche car l’application ne vient pas de Google Play. Vérifiez que vous l’avez obtenue avec le code 8261593 ou sur ce site, puis choisissez « Plus de détails » et « Installer quand même ».',
    h6: 'Faut-il toujours Internet ?', h6t: 'Non. L’écran et vos applications installées s’ouvrent sans connexion. Seules la boutique et les mises à jour en ont besoin.',
    f6: 'Ni compte, ni inscription', f6t: 'Vous l’ouvrez et l’utilisez aussitôt. La liste de vos applications reste sur votre TV : Electro-Sat ne l’envoie à personne.',
    page: 'Electro-Sat | Un écran d’accueil léger pour votre TV', nav: 'Installation', title: 'Un écran d’accueil léger pour votre TV',
    lead: 'Votre TV et vos applications préférées sur un seul écran clair. Un lanceur pour appareils Android, de moins de 1 Mo.',
    code: 'Tapez ce code dans l’application Downloader', how: 'Comment l’installer ?', apk: 'Télécharger directement l’APK',
    install: 'Installer sur la TV',
    s1: 'Installez Downloader', s1t: 'Ouvrez Google Play sur la TV et cherchez Downloader by AFTVnews.',
    s2: 'Tapez le code', s2t: 'Ouvrez Downloader, tapez 8261593, puis Go. Le téléchargement d’Electro-Sat démarre tout seul.',
    s3: 'Autorisez l’installation', s3t: 'Si un message de sécurité apparaît, choisissez Paramètres, activez Downloader, puis revenez. Android ne le demande qu’une fois.',
    s4: 'Installez et ouvrez', s4t: 'Appuyez sur Installer, puis sur Ouvrir.',
    s5: 'Faites-en votre écran d’accueil', s5t: 'Dans les paramètres d’Electro-Sat, choisissez « {home} ». Il s’affiche ensuite à l’allumage de la TV.',
    help: 'En cas de problème',
    h1: 'Je ne trouve pas Downloader', h1t: 'Cherchez « aftvnews ». S’il n’apparaît pas, ouvrez aftv.news/8261593 dans le navigateur de l’appareil, ou téléchargez l’APK sur votre téléphone et copiez-le sur la TV avec une clé USB.',
    h2: 'La TV refuse l’installation', h2t: 'Ouvrez Paramètres, Applications, Sécurité et restrictions, Sources inconnues, puis activez Downloader. Si ce menu manque, activez d’abord le mode développeur : dans « À propos », appuyez sept fois sur le numéro de version (Build).',
    h3: 'Le bouton Accueil ouvre toujours l’ancien écran', h3t: 'Certains appareils, surtout sous Google TV, ne permettent pas de changer d’écran d’accueil. Ouvrez alors Electro-Sat comme une application ordinaire.',
    h4: 'Je veux retrouver mon ancien écran', h4t: 'Désinstallez Electro-Sat depuis les paramètres de la TV. L’ancien écran revient et vos applications restent.',
    size: 'Plus petit qu’une photo prise avec votre téléphone. Il se télécharge vite et laisse la place à vos applications.',
    f1: 'La TV d’abord', f1t: 'Un grand bouton ouvre l’application TV de votre choix, à côté de vos favoris.',
    f2: 'Pensé pour la télécommande', f2t: 'Tout se fait avec les flèches et OK. Ni souris, ni clavier.',
    f3: 'Une boutique intégrée', f3t: 'Des applications choisies par Electro-Sat, à installer sans code ni lien.',
    f4: 'Dans votre langue', f4t: 'Arabe, français et anglais. Il suit la langue de la TV.',
    f5: 'Mis à jour avec votre accord', f5t: 'Il vous prévient quand une version sort, et vous l’installez depuis l’écran.',
    contact: 'Besoin d’aide ?', share: 'Partager cette page', copied: 'Lien copié', version: 'Version {0}',
    phone: 'Téléphone', website: 'Site web', email: 'E-mail', language: 'Langue',
    fine: 'Android TV et Google TV sont des marques de Google LLC. Downloader est une application d’AFTVnews. Electro-Sat n’est affilié à aucun des deux.'
  },
  en: {
    try: 'Try it', demo: 'Try it before you install it', demot: 'This is a working copy of the screen. Use the remote, your keyboard’s arrows, or tap the TV.',
    i1: 'Hold OK on an app to move or remove it.', i2: 'Open the store and install an app.', i3: 'In the settings, change the language and the TV app.',
    sample: 'The apps here are only examples. On your TV you see your own.',
    tvlabel: 'Demo of the home screen. Use the arrow keys, Enter and Escape.', back: 'Back', home: 'Home', up: 'Up', down: 'Down', left: 'Left', right: 'Right',
    fits: 'Will it work on your device?', k1: 'A TV with Android TV or Google TV', k2: 'An Android box', k3: 'A Samsung or LG TV', k4: 'I don’t know',
    v1: 'Yes', r1: 'It needs Android 8.0 or newer, shown in the settings under About. Some Google TV devices don’t allow another home screen. There you open Electro-Sat like any other app.',
    v2: 'Yes', r2: 'It needs Android 8.0 or newer. You can find the version in the box’s settings, under About.',
    v3: 'Not directly', r3: 'These TVs don’t run Android. Plug an Android box into the HDMI port and install Electro-Sat on the box.',
    v4: 'Look for Google Play', r4: 'If Google Play is among the apps on the TV or box, the device runs Android, and Electro-Sat can be installed on it from Android 8.0.',
    h5: 'A Google Play Protect message appears', h5t: 'It appears because the app is not from Google Play. Make sure you got it with the code 8261593 or from this site, then choose More details and Install anyway.',
    h6: 'Does it always need the internet?', h6t: 'No. The screen and your installed apps open without it. Only the store and updates need it.',
    f6: 'No account, no sign-up', f6t: 'Open it and use it right away. The list of your apps stays on your TV. Electro-Sat sends it to no one.',
    page: 'Electro-Sat | A lighter home screen for your TV', nav: 'How to install', title: 'A lighter home screen for your TV',
    lead: 'Your TV and your favourite apps on one clear screen. A launcher for Android devices, under 1 MB.',
    code: 'Type this code in the Downloader app', how: 'How do I install it?', apk: 'Download the APK directly',
    install: 'Install it on the TV',
    s1: 'Get Downloader', s1t: 'Open Google Play on the TV and search for Downloader by AFTVnews.',
    s2: 'Type the code', s2t: 'Open Downloader, type 8261593, then press Go. Electro-Sat starts downloading by itself.',
    s3: 'Allow the install', s3t: 'If a security message appears, choose Settings, turn Downloader on, then go back. Android asks only once.',
    s4: 'Install and open', s4t: 'Press Install, then Open.',
    s5: 'Make it your home screen', s5t: 'In Electro-Sat’s settings, choose “{home}”. From then on it appears when the TV turns on.',
    help: 'If something goes wrong',
    h1: 'I can’t find Downloader', h1t: 'Search for “aftvnews”. If it still isn’t there, open aftv.news/8261593 in the device’s browser, or download the APK on your phone and copy it to the TV with a USB stick.',
    h2: 'The TV won’t let me install', h2t: 'Open Settings, Apps, Security & restrictions, Unknown sources, then turn Downloader on. If that menu is missing, enable developer mode first: under About, press the Build number seven times.',
    h3: 'The Home button still opens the old screen', h3t: 'Some devices, mostly those with Google TV, don’t allow another home screen. Open Electro-Sat there like any other app.',
    h4: 'I want my old screen back', h4t: 'Uninstall Electro-Sat from the TV’s settings. The old screen returns and your apps stay.',
    size: 'Smaller than a photo from your phone. It downloads fast and leaves the space to your apps.',
    f1: 'TV comes first', f1t: 'One large button opens the TV app you choose, with your favourites beside it.',
    f2: 'Made for the remote', f2t: 'Everything works with the arrows and OK. No mouse, no keyboard.',
    f3: 'A store on the screen', f3t: 'Apps chosen by Electro-Sat, installed without a code or a link.',
    f4: 'In your language', f4t: 'Arabic, French and English. It follows the TV’s language.',
    f5: 'Updates when you agree', f5t: 'It tells you when a new version is out, and you install it from the same screen.',
    contact: 'Need help?', share: 'Share this page', copied: 'Link copied', version: 'Version {0}',
    phone: 'Phone', website: 'Website', email: 'Email', language: 'Language',
    fine: 'Android TV and Google TV are trademarks of Google LLC. Downloader is an app by AFTVnews. Electro-Sat is not affiliated with either.'
  }
};
const $ = id => document.getElementById(id);
WORDS.ar = {page: document.title, copied: 'نُسخ الرابط', version: 'النسخة {0}', phone: 'الهاتف', website: 'الموقع', email: 'البريد الإلكتروني', language: 'اللغة',
tvlabel: 'تجربة الشاشة الرئيسية. استعمل الأسهم وEnter وEscape.', back: 'رجوع', home: 'الرئيسية', up: 'أعلى', down: 'أسفل', left: 'يسار', right: 'يمين',
  v1: 'نعم', r1: 'يحتاج أندرويد 8.0 أو أحدث، وتجد الإصدار في الإعدادات ضمن «حول». بعض أجهزة Google TV لا تسمح بتغيير الشاشة الرئيسية، فتفتح Electro-Sat منها كأي تطبيق.',
  v2: 'نعم', r2: 'يحتاج أندرويد 8.0 أو أحدث. تجد الإصدار في إعدادات البوكس، ضمن «حول».',
  v3: 'ليس مباشرة', r3: 'هذه التلفازات لا تعمل بنظام أندرويد. وصّل بها أندرويد بوكس من منفذ HDMI، وثبّت Electro-Sat على البوكس.',
  v4: 'ابحث عن Google Play', r4: 'إذا وجدت Google Play بين تطبيقات التلفاز أو البوكس، فالجهاز يعمل بأندرويد، ويمكن تثبيت Electro-Sat عليه ابتداء من أندرويد 8.0.',};
for (const node of document.querySelectorAll('[data-t]')) WORDS.ar[node.dataset.t] = node.textContent;
const HOME = {fr: 'Démarrer sur Electro-Sat', en: 'Start with Electro-Sat'};

let language = (navigator.languages || [navigator.language]).map(tag => String(tag).slice(0, 2).toLowerCase()).find(code => WORDS[code]) || 'en';
try { language = WORDS[localStorage.getItem('site-language')] ? localStorage.getItem('site-language') : language; } catch (_) { /* storage may be blocked */ }
let version = '', contacts = [];

function draw() {
  const words = WORDS[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.title = words.page;
  for (const node of document.querySelectorAll('[data-t]')) node.textContent = words[node.dataset.t].replace('{home}', HOME[language]);
  for (const node of document.querySelectorAll('[data-label]')) node.setAttribute('aria-label', words[node.dataset.label]);
  $('kinds').setAttribute('aria-label', words.fits);
  $('language').value = language; $('language').setAttribute('aria-label', words.language);
  $('version').hidden = !version; $('version').textContent = words.version.replace('{0}', version);
  $('contact').hidden = !contacts.length;
  $('links').replaceChildren(...contacts.map(contact => {
    const link = document.createElement('a'), name = document.createElement('small'), value = document.createElement('b');
    link.href = contact.href; link.rel = 'noopener noreferrer';
    if (contact.href.startsWith('https:')) link.target = '_blank';
    name.textContent = contact.label || NAMES[contact.type] || words[contact.type];
    value.textContent = contact.shown; value.dir = 'ltr';
    link.append(name, value);
    return link;
  }));
  judge();
}
function choose(next) {
  language = next;
  try { localStorage.setItem('site-language', language); } catch (_) { /* it lasts until the page closes */ }
  draw(); Demo.speak(language);
}
$('language').addEventListener('change', event => choose(event.target.value));

/* will it work on this device? */
function judge() {
  const kind = document.querySelector('#kinds input:checked').value, words = WORDS[language];
  $('verdict').textContent = words['v' + kind]; $('reason').textContent = words['r' + kind];
}
$('kinds').addEventListener('change', judge);

/* the code moves into the header once the large one has scrolled away */
new IntersectionObserver(entries => {
  const away = !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0;
  $('chip').classList.toggle('shown', away); $('chip').tabIndex = away ? 0 : -1;
}).observe($('code'));

/* the contacts and the version come from the server, so the dashboard changes them here too */
const NAMES = {whatsapp: 'WhatsApp', facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', telegram: 'Telegram'};
function readContact({type, value, label, enabled}) {
  if (!enabled || typeof value !== 'string') return null;
  const contact = {type, label: String(label || ''), shown: value};
  if (type === 'whatsapp') contact.href = 'https://wa.me/' + value.replace(/\D/g, '');
  else if (type === 'phone') contact.href = 'tel:' + value.replace(/[^+\d]/g, '');
  else if (type === 'email') contact.href = 'mailto:' + value;
  else if ((NAMES[type] || type === 'website') && value.startsWith('https://')) { contact.href = value; contact.shown = value.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, ''); }
  else return null;
  return contact;
}
const tell = () => Demo.set({version, contacts: contacts.map(contact => ({...contact, name: contact.label || NAMES[contact.type] || ''}))});
const get = url => fetch(url).then(answer => { if (!answer.ok) throw new Error(answer.status); return answer.json(); });
get('/contact.json')
  .then(data => { contacts = data.links.map(readContact).filter(Boolean); draw(); tell(); }).catch(() => {});
get('/version.json')
  .then(data => { version = String(data.version); draw(); tell(); }).catch(() => {});

let shareTimer = 0;
$('share').addEventListener('click', async () => {
  const url = 'https://electro-sat.pages.dev/';
  try {
    if (navigator.share) { await navigator.share({title: document.title, url}); return; }
    await navigator.clipboard.writeText(url);
    $('share').textContent = WORDS[language].copied;
    clearTimeout(shareTimer); shareTimer = setTimeout(() => { $('share').textContent = WORDS[language].share; }, 2500);
  } catch (_) { /* closed without sharing */ }
});
draw(); Demo.speak(language);
