'use strict';
// Arabic is written in index.html. These are the other two languages, by data-t.
const WORDS = {
  fr: {
    page: 'Electro-Sat | Un écran d’accueil léger pour votre TV', nav: 'Installation', title: 'Un écran d’accueil léger pour votre TV',
    lead: 'Votre TV et vos applications préférées sur un seul écran clair. Un lanceur pour appareils Android, de moins de 1 Mo.',
    code: 'Tapez ce code dans l’application Downloader', how: 'Comment l’installer ?', apk: 'Télécharger directement l’APK',
    p1: 'Applications', p2: 'Boutique', p3: 'Paramètres', p4: 'Contact',
    install: 'Installer sur la TV',
    s1: 'Installez Downloader', s1t: 'Ouvrez Google Play sur la TV et cherchez Downloader by AFTVnews.',
    s2: 'Tapez le code', s2t: 'Ouvrez Downloader, tapez 5586220, puis Go. Le téléchargement d’Electro-Sat démarre tout seul.',
    s3: 'Autorisez l’installation', s3t: 'Si un message de sécurité apparaît, choisissez Paramètres, activez Downloader, puis revenez. Android ne le demande qu’une fois.',
    s4: 'Installez et ouvrez', s4t: 'Appuyez sur Installer, puis sur Ouvrir.',
    s5: 'Faites-en votre écran d’accueil', s5t: 'Dans les paramètres d’Electro-Sat, choisissez « {home} ». Il s’affiche ensuite à l’allumage de la TV.',
    help: 'En cas de problème',
    h1: 'Je ne trouve pas Downloader', h1t: 'Cherchez « aftvnews ». S’il n’apparaît pas, ouvrez aftv.news/5586220 dans le navigateur de l’appareil, ou téléchargez l’APK sur votre téléphone et copiez-le sur la TV avec une clé USB.',
    h2: 'La TV refuse l’installation', h2t: 'Ouvrez Paramètres, Applications, Sécurité et restrictions, Sources inconnues, puis activez Downloader. Si ce menu manque, activez d’abord le mode développeur : dans « À propos », appuyez sept fois sur le numéro de version (Build).',
    h3: 'Le bouton Accueil ouvre toujours l’ancien écran', h3t: 'Certains appareils, surtout sous Google TV, ne permettent pas de changer d’écran d’accueil. Ouvrez alors Electro-Sat comme une application ordinaire.',
    h4: 'Je veux retrouver mon ancien écran', h4t: 'Désinstallez Electro-Sat depuis les paramètres de la TV. L’ancien écran revient et vos applications restent.',
    size: 'Plus petit qu’une photo prise avec votre téléphone. Il se télécharge vite et laisse la place à vos applications.',
    f1: 'La TV d’abord', f1t: 'Un grand bouton ouvre l’application TV de votre choix, à côté de vos favoris.',
    f2: 'Pensé pour la télécommande', f2t: 'Tout se fait avec les flèches et OK. Ni souris, ni clavier.',
    f3: 'Une boutique intégrée', f3t: 'Des applications choisies par Electro-Sat, à installer sans code ni lien.',
    f4: 'Dans votre langue', f4t: 'Arabe, français et anglais. Il suit la langue de la TV.',
    f5: 'Mis à jour avec votre accord', f5t: 'Il vous prévient quand une version sort, et vous l’installez depuis l’écran.',
    devices: 'Compatible avec', android: 'Android 8.0 ou plus récent. La version est indiquée dans les paramètres de l’appareil, sous « À propos ».',
    contact: 'Besoin d’aide ?', share: 'Partager cette page', copied: 'Lien copié', source: 'Code source et licence (GPL-3.0)', version: 'Version {0}',
    phone: 'Téléphone', website: 'Site web', email: 'E-mail', language: 'Langue',
    fine: 'Android TV et Google TV sont des marques de Google LLC. Downloader est une application d’AFTVnews. Electro-Sat n’est affilié à aucun des deux.',
    tv: ['Votre TV', 'Votre appli TV'], films: ['Favori', 'Films'], music: ['Favori', 'Musique'], photos: ['Favori', 'Photos']
  },
  en: {
    page: 'Electro-Sat | A lighter home screen for your TV', nav: 'How to install', title: 'A lighter home screen for your TV',
    lead: 'Your TV and your favourite apps on one clear screen. A launcher for Android devices, under 1 MB.',
    code: 'Type this code in the Downloader app', how: 'How do I install it?', apk: 'Download the APK directly',
    p1: 'All apps', p2: 'App store', p3: 'Settings', p4: 'Contact us',
    install: 'Install it on the TV',
    s1: 'Get Downloader', s1t: 'Open Google Play on the TV and search for Downloader by AFTVnews.',
    s2: 'Type the code', s2t: 'Open Downloader, type 5586220, then press Go. Electro-Sat starts downloading by itself.',
    s3: 'Allow the install', s3t: 'If a security message appears, choose Settings, turn Downloader on, then go back. Android asks only once.',
    s4: 'Install and open', s4t: 'Press Install, then Open.',
    s5: 'Make it your home screen', s5t: 'In Electro-Sat’s settings, choose “{home}”. From then on it appears when the TV turns on.',
    help: 'If something goes wrong',
    h1: 'I can’t find Downloader', h1t: 'Search for “aftvnews”. If it still isn’t there, open aftv.news/5586220 in the device’s browser, or download the APK on your phone and copy it to the TV with a USB stick.',
    h2: 'The TV won’t let me install', h2t: 'Open Settings, Apps, Security & restrictions, Unknown sources, then turn Downloader on. If that menu is missing, enable developer mode first: under About, press the Build number seven times.',
    h3: 'The Home button still opens the old screen', h3t: 'Some devices, mostly those with Google TV, don’t allow another home screen. Open Electro-Sat there like any other app.',
    h4: 'I want my old screen back', h4t: 'Uninstall Electro-Sat from the TV’s settings. The old screen returns and your apps stay.',
    size: 'Smaller than a photo from your phone. It downloads fast and leaves the space to your apps.',
    f1: 'TV comes first', f1t: 'One large button opens the TV app you choose, with your favourites beside it.',
    f2: 'Made for the remote', f2t: 'Everything works with the arrows and OK. No mouse, no keyboard.',
    f3: 'A store on the screen', f3t: 'Apps chosen by Electro-Sat, installed without a code or a link.',
    f4: 'In your language', f4t: 'Arabic, French and English. It follows the TV’s language.',
    f5: 'Updates when you agree', f5t: 'It tells you when a new version is out, and you install it from the same screen.',
    devices: 'Works on', android: 'Needs Android 8.0 or newer. You can find the version in the device’s settings, under About.',
    contact: 'Need help?', share: 'Share this page', copied: 'Link copied', source: 'Source code and licence (GPL-3.0)', version: 'Version {0}',
    phone: 'Phone', website: 'Website', email: 'Email', language: 'Language',
    fine: 'Android TV and Google TV are trademarks of Google LLC. Downloader is an app by AFTVnews. Electro-Sat is not affiliated with either.',
    tv: ['Your TV', 'Your TV app'], films: ['Favourite app', 'Films'], music: ['Favourite app', 'Music'], photos: ['Favourite app', 'Photos']
  }
};
const $ = id => document.getElementById(id);
WORDS.ar = {page: document.title, copied: 'نُسخ الرابط', version: 'النسخة {0}', phone: 'الهاتف', website: 'الموقع', email: 'البريد الإلكتروني', language: 'اللغة',
  tv: ['تلفازك', 'تطبيق التلفاز'], films: ['تطبيق مفضل', 'أفلام'], music: ['تطبيق مفضل', 'موسيقى'], photos: ['تطبيق مفضل', 'صور']};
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
  focusTile(tile);
}
$('language').addEventListener('change', event => {
  language = event.target.value;
  try { localStorage.setItem('site-language', language); } catch (_) { /* it lasts until the page closes */ }
  draw();
});

/* the TV: the focus walks along the row, as with a remote */
const tiles = [...document.querySelectorAll('#tv-row [data-n]')];
let tile = 0;
function focusTile(next) {
  tile = next % tiles.length;
  tiles.forEach((node, i) => node.classList.toggle('on', i === tile));
  [$('tv-eyebrow').textContent, $('tv-title').textContent] = WORDS[language][tiles[tile].dataset.n];
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => { if (!document.hidden) focusTile(tile + 1); }, 2600);
const clock = () => { $('clock').textContent = new Date().toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'}); };
clock(); setInterval(clock, 20000);

/* the contacts and the version come from the launcher's project, so the dashboard changes them here too */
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
const get = url => fetch(url).then(answer => { if (!answer.ok) throw new Error(answer.status); return answer.json(); });
get('https://raw.githubusercontent.com/Dali-jobrane/electro-sat-launcher/main/contact.json')
  .then(data => { contacts = data.links.map(readContact).filter(Boolean); draw(); }).catch(() => {});
get('https://api.github.com/repos/Dali-jobrane/electro-sat-launcher/releases/latest')
  .then(data => { version = String(data.tag_name).replace(/^v/, ''); draw(); }).catch(() => {});

let shareTimer = 0;
$('share').addEventListener('click', async () => {
  const url = 'https://dali-jobrane.github.io/electro-sat/';
  try {
    if (navigator.share) { await navigator.share({title: document.title, url}); return; }
    await navigator.clipboard.writeText(url);
    $('share').textContent = WORDS[language].copied;
    clearTimeout(shareTimer); shareTimer = setTimeout(() => { $('share').textContent = WORDS[language].share; }, 2500);
  } catch (_) { /* closed without sharing */ }
});
draw();
