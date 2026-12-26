import { writeFileSync } from 'node:fs';

const sections = ['technical', 'security', 'research', 'perspectives'];
const [title, section = 'technical'] = process.argv.slice(2);
const slug = title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!slug || !sections.includes(section)) {
  console.error(`Usage: npm run new -- "English title" <${sections.join('|')}>`);
  process.exit(1);
}
const date = new Date().toISOString().slice(0, 10);
const file = `src/content/posts/${slug}.md`;
writeFileSync(file, `---
title: ${JSON.stringify(title)}
date: ${date}
section: ${section}
type: Learning notes
draft: true
---

## The question
`, { flag: 'wx' });
console.log(`Created ${file}`);
