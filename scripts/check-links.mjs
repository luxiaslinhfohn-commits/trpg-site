/**
 * 简单的站内链接检查器。需要先启动 dev 或 preview 服务器。
 *
 *   node scripts/check-links.mjs
 *   node scripts/check-links.mjs http://localhost:4321
 */
const base = process.argv[2] ?? 'http://localhost:4321';

const seen = new Set();
const queue = ['/'];
const failures = [];

while (queue.length > 0) {
  const path = queue.shift();
  if (!path || seen.has(path)) continue;
  seen.add(path);

  let response;
  try {
    response = await fetch(new URL(path, base));
  } catch (error) {
    failures.push([path, error.message]);
    continue;
  }

  if (!response.ok) {
    failures.push([path, response.status]);
    continue;
  }

  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('text/html')) continue;

  const html = await response.text();
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (
      url.startsWith('http') ||
      url.startsWith('mailto:') ||
      url.startsWith('#') ||
      url.startsWith('data:')
    ) {
      continue;
    }
    if (url.startsWith('/')) {
      queue.push(url.split('#')[0]);
    }
  }
}

console.log(`Checked ${seen.size} internal URLs.`);
if (failures.length > 0) {
  console.error('Broken URLs:');
  for (const [path, status] of failures) console.error(`  ${status}  ${path}`);
  process.exit(1);
}
console.log('No broken internal links.');
