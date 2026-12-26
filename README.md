# Electro-Sat

صفحة تعريف وتنزيل Electro-Sat، شاشة رئيسية خفيفة لأجهزة Android TV وGoogle TV وأندرويد بوكس.

**https://electro-sat.pages.dev**

- `site/` is the page; electro-sat.pages.dev reads it from here within a few minutes. `site/index.html` holds the Arabic text and `site/page.js` holds French and English. `site/demo.js` is the TV that works on the page: the launcher's own screens and words, with example apps.
- `/app` on that address always gives the newest official version.
- After changing `style.css`, `page.js` or `demo.js`, raise its `?v=` number in `site/index.html`.
- `update-site.bat` publishes this folder from the owner's computer. The root `index.html` only sends visitors of the old address on.

Typeface: Readex Pro, SIL Open Font License 1.1 (`site/ReadexPro-OFL.txt`).
