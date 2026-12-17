// Rebuilds resume.pdf and the link-preview image from index.html.
// Usage (from the repo root, with Node installed):
//   npx -y http-server -p 8765 . &      # or: python3 -m http.server 8765
//   npx -y playwright@1 install chromium   (first time only)
//   node tools/make-resume-pdf.js
// No Node? Open the site in Chrome, press Ctrl/Cmd+P, choose "Save as PDF",
// Letter size, and save it over resume.pdf. The print layout is built in.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('http://localhost:8765/');
  await p.emulateMedia({ media: 'print' });
  await p.pdf({ path: 'resume.pdf', format: 'Letter', printBackground: true, scale: 0.94 });
  const s = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await s.goto('http://localhost:8765/'); await s.waitForTimeout(1800);
  await s.addStyleTag({ content: '.topbar{display:none}.hero{height:630px;padding-top:70px}.hero-actions{display:none}.hero-lede{margin-bottom:0}.route{margin-top:48px}' });
  await s.screenshot({ path: 'assets/img/share-card.png' });
  await b.close();
})();
