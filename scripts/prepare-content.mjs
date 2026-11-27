import fs from 'node:fs';
import path from 'node:path';
import { pageIds, parseManuscript, sha, validateApproval } from './content-core.mjs';
const mode = process.env.JIMLAN_BUILD_MODE || 'private-review';
if (!['private-review', 'public'].includes(mode)) throw new Error('Unknown build mode');
const source = process.env.JIMLAN_CONTENT_DIR || (fs.existsSync('site-review-source') ? 'site-review-source' : '../jimlan-website-documentation');
const fixture = process.env.JIMLAN_USE_FIXTURE === '1';
const { showInsurance } = JSON.parse(fs.readFileSync('src/content/site-features.json','utf8'));
if (fixture && mode === 'public') throw new Error('Fixture content cannot be published');
let pages = {}, footer = [], inputs = '';
if (fixture) {
  for (const id of pageIds) pages[id] = { id, route: id==='home'?'/':`/${id}`, title: `Preview ${id}`, description: 'Synthetic test content.', blocks: Array.from({length: id==='about-us'?35:id==='home'?19:id==='contact'?16:8}, (_,i) => ({id:`${id}-${String(i+1).padStart(2,'0')}`, kind:i===0?'h1':i===1?'h2':'paragraph',text:i===0?`Preview ${id}`:`Synthetic paragraph ${i+1}.`})) };
  footer = ['Jimlan Consulting Group', 'Synthetic test footer']; inputs = JSON.stringify(pages);
} else {
  if (!fs.existsSync(path.join(source, 'pages'))) throw new Error('Private manuscripts are not in the public repository. Set JIMLAN_CONTENT_DIR to the documentation package, or use JIMLAN_USE_FIXTURE=1 for synthetic development.');
  const seo = fs.readFileSync(path.join(source,'07-seo.md'),'utf8');
  inputs += seo;
  for (const id of pageIds) {
    const text = fs.readFileSync(path.join(source,'pages',`${id}.md`),'utf8'); inputs += text;
    const page = parseManuscript(text,id);
    // Preserve block positions but remove the designer-only form heading from every payload.
    if (id === 'contact') page.blocks = page.blocks.map(b => b.id === 'contact-08' ? {...b, kind:'paragraph', text:''} : b);
    const row = seo.split('\n').find(line => line.startsWith(`| \`${page.route}\` |`));
    const cells = row?.replace(/\\\|/g,'—').split('|').map(t=>t.trim());
    if (!cells?.[2] || !cells?.[3]) throw new Error(`Missing SEO for ${id}`);
    pages[id] = {...page, title: cells[2], description: cells[3]};
  }
  const rawFooter = fs.readFileSync(path.join(source,'shared','footer.md'),'utf8'); inputs += rawFooter;
  footer = rawFooter.replace(/^---[\s\S]*?\n---/,'').replace(/<!--[\s\S]*?-->/g,'').trim().replace(/\n\s*\n-\s/g,' • ').split(/\n\s*\n/).map(s=>s.replace(/\n/g,' '));
}
const contentHash = sha(inputs);
if (mode === 'public') {
  const approvals = JSON.parse(fs.readFileSync('review/approvals.json','utf8'));
  validateApproval(approvals, contentHash);
  // Public release implementation must be completed deliberately, not by a flag flip.
  throw new Error('Public launch is not enabled: reviewed legal pages, disclosure decisions, form delivery and final release verification are still required. Use the protected private review build.');
}
const origin = process.env.JIMLAN_SITE_ORIGIN || 'https://jimlan-consulting-group.guerakun.chatgpt.site';
if (!/^https:\/\/[a-z0-9.-]+$/.test(origin)) throw new Error('Invalid site origin');
if (fixture) pages['financial-insurance'].route = '/insurance-services';
if (!showInsurance) {
  delete pages['financial-insurance'];
  delete pages.medicare;
  // Keep manuscript block positions stable for the page templates.
  const replacements = {
    'home-03': 'Your Partner in Business Growth and Operational Excellence',
    'home-05': 'We bring together seasoned professionals with extensive expertise in pharmaceutical and healthcare industries, sales and business development, supply chain management, industrial operations, and data analytics.',
    'home-07': 'Whether you want to grow your business, improve operational performance, or turn data into meaningful insight, our approach begins by listening. We take time to understand your priorities before recommending next steps.',
    'home-08': 'Business Consulting',
    'home-11': '', 'home-12': '',
    'home-19': '[Explore Business Services] • [Schedule a Consultation]',
    'about-us-07': 'To empower businesses with professional expertise and practical solutions that support sustainable growth, operational excellence, and informed decisions.',
    'about-us-13': '',
    'about-us-15': 'He has built strong, long-standing professional relationships through consultative selling, deep knowledge of healthcare markets, and a customer-focused approach.',
    'about-us-20': '', 'about-us-21': '', 'about-us-24': '', 'about-us-27': '', 'about-us-33': '',
    'why-jimlan-08': 'Capabilities that span commercial growth, operations, and analytics.',
    'contact-03': 'Whether you need support with business development, supply chain and operations, or data analytics, we welcome the opportunity to discuss your needs.',
    'contact-07': 'Consultations: By appointment. Business consulting may be offered in person or remotely depending on the engagement.',
    'contact-13': 'Service of Interest: Business Consulting / Data Analytics / Other',
  };
  for (const page of Object.values(pages)) {
    page.blocks = page.blocks.map(block => ({...block, text: replacements[block.id] ?? block.text}));
  }
  if (!fixture) {
    pages.home.title = 'Jimlan Consulting Group — Business Consulting';
    pages.home.description = 'Explore Jimlan Consulting Group’s business consulting and data analytics services from Buffalo, New York.';
    pages['about-us'].description = 'Meet founders James and Lailani Bessing and learn about Jimlan’s multidisciplinary approach to business consulting.';
    pages.contact.description = 'Contact Jimlan Consulting Group in Buffalo, New York to discuss business consulting or data analytics.';
    footer = footer.map(line => line.split(' • ').filter(item => !/insurance|medicare/i.test(item)).join(' • '));
  }
}
fs.mkdirSync('src/content/generated',{recursive:true});
fs.writeFileSync('src/content/generated/site.json',JSON.stringify({mode,pages,footer,contentHash,origin},null,2));
console.log(`Prepared ${Object.keys(pages).length} pages for protected ${mode}; forms do not send.`);
