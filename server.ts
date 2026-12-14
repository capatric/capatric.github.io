import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { loadSite, renderNotFound, renderPage, renderPost } from './lib/site.ts';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT) || 3000;

app.use('/assets', express.static(path.join(rootDir, 'assets')));

function normalizePath(reqPath: string): string {
  if (reqPath === '/' || reqPath === '') return '/';
  const clean = reqPath.replace(/\/+$/, '');
  return `${clean}/`;
}

app.use(async (req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    next();
    return;
  }

  try {
    const site = loadSite(rootDir);
    const normalized = normalizePath(req.path);

    const matchedPage = site.pages.find((p) => normalizePath(p.url) === normalized);
    if (matchedPage) {
      const html = await renderPage(site, matchedPage);
      res.type('html').send(html);
      return;
    }

    const matchedPost = site.posts.find((p) => normalizePath(p.url) === normalized);
    if (matchedPost) {
      const html = await renderPost(site, matchedPost);
      res.type('html').send(html);
      return;
    }

    const notFoundHtml = await renderNotFound(site, req.path);
    res.status(404).type('html').send(notFoundHtml);
  } catch (err) {
    console.error('Failed to render route:', req.path, err);
    res.status(500).type('text/plain').send('Internal Server Error');
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${port}`);
});
