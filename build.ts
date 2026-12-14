import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadSite, renderPage, renderPost } from './lib/site.ts';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(rootDir, 'dist');

function urlToOutputPath(url: string): string {
  const clean = url.replace(/^\/+|\/+$/g, '');
  if (!clean) {
    return path.join(distDir, 'index.html');
  }
  return path.join(distDir, clean, 'index.html');
}

function writeHtml(targetPath: string, html: string): void {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, html, 'utf8');
}

async function build(): Promise<void> {
  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });

  const site = loadSite(rootDir);

  for (const page of site.pages) {
    const html = await renderPage(site, page);
    writeHtml(urlToOutputPath(page.url), html);
  }

  for (const post of site.posts) {
    const html = await renderPost(site, post);
    writeHtml(urlToOutputPath(post.url), html);
  }

  const assetsSrc = path.join(rootDir, 'assets');
  if (fs.existsSync(assetsSrc)) {
    fs.cpSync(assetsSrc, path.join(distDir, 'assets'), { recursive: true });
  }

  console.log(
    `Built ${site.pages.length} pages and ${site.posts.length} posts into dist/.`,
  );
}

build().catch((err) => {
  console.error('Build failed:', err);
  process.exit(1);
});
