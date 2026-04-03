import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(__dirname, '..', 'src');

const newNav = `               <ul class="navbar-nav align-items-xl-center navbar-nav-scroll">
                  <li><a href="index.html">Home</a></li>
                  <li><a href="tour-list.html">Our Trips</a></li>
                  <li><a href="about-us.html">About Us</a></li>
                  <li><a href="blog-grid.html">Blog</a></li>
                  <li><a href="faqs.html">FAQs</a></li>
                  <li><a href="terms-conditions.html">How to Book</a></li>
                  <li><a href="contact.html">Contact</a></li>
               </ul>`;

function replaceMainNav(html) {
  const startMark = '<ul class="navbar-nav align-items-xl-center navbar-nav-scroll">';
  const i = html.indexOf(startMark);
  if (i === -1) return html;

  let depth = 1;
  let pos = i + startMark.length;
  while (pos < html.length && depth > 0) {
    const nextOpen = html.indexOf('<ul', pos);
    const nextClose = html.indexOf('</ul>', pos);
    if (nextClose === -1) return html;
    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth += 1;
      pos = nextOpen + 3;
    } else {
      depth -= 1;
      pos = nextClose + 5;
    }
  }
  if (depth !== 0) return html;
  return html.slice(0, i) + newNav + html.slice(pos);
}

for (const f of fs.readdirSync(srcDir)) {
  if (!f.endsWith('.html')) continue;
  const p = path.join(srcDir, f);
  let c = fs.readFileSync(p, 'utf8');
  const n = replaceMainNav(c);
  if (n !== c) {
    fs.writeFileSync(p, n);
    console.log('updated nav:', f);
  }
}
