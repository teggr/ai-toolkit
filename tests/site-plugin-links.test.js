const assert = require('assert');
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '../docs/index.html'), 'utf8');
const helpers = html.split('// site-helpers:start')[1].split('// site-helpers:end')[0];
const { githubTreeUrl, githubBlobUrl } = new Function(
  `const OWNER='teggr', REPO='ai-toolkit', BRANCH='main';${helpers};return {githubTreeUrl, githubBlobUrl};`)();

assert.strictEqual(githubTreeUrl('discovery'), 'https://github.com/teggr/ai-toolkit/tree/main/discovery');
assert.strictEqual(githubBlobUrl('discovery/skills/a b/SKILL.md'),
  'https://github.com/teggr/ai-toolkit/blob/main/discovery/skills/a%20b/SKILL.md');
assert.ok(html.includes("plugin.type === 'plugin'\n        ? `<a class=\"card-bundle-link\""), 'bundle link only on bundled plugins');
assert.ok(html.includes('githubBlobUrl(resource.path)'), 'resources are linked');
console.log('ok');
