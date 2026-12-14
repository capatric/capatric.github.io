import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { load as loadYaml } from 'js-yaml';
import { Liquid } from 'liquidjs';
import { marked } from 'marked';

export interface NavItem {
  title: string;
  url: string;
}

export interface SiteConfig {
  title: string;
  email?: string;
  description?: string;
  url?: string;
  github_username?: string;
  linkedin_username?: string;
  baseurl?: string;
  lang?: string;
  social_image?: string;
  permalink?: string;
  navigation?: NavItem[];
  [key: string]: unknown;
}

export interface PostItem {
  slug: string;
  url: string;
  title: string;
  date: Date;
  description?: string;
  excerpt: string;
  layout: string;
  contentRaw: string;
  frontMatter: Record<string, unknown>;
}

export interface PageItem {
  sourcePath: string;
  url: string;
  title?: string;
  layout: string;
  contentRaw: string;
  frontMatter: Record<string, unknown>;
}

export interface LoadedSite {
  config: SiteConfig;
  posts: PostItem[];
  pages: PageItem[];
  layouts: Map<string, { layout?: string; template: string }>;
}

function normalizeBaseurl(baseurl?: string): string {
  if (!baseurl || baseurl === '/') return '';
  return baseurl.replace(/\/+$/, '');
}

function joinUrl(base: string, target: string): string {
  const cleanBase = base.replace(/\/+$/, '');
  const cleanTarget = target.startsWith('/') ? target : `/${target}`;
  return `${cleanBase}${cleanTarget}`;
}

function slugify(value: unknown): string {
  return String(value ?? '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseUtcDate(value: unknown, fallbackDateStr?: string): Date {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value;
  }
  const raw = typeof value === 'string' ? value.trim() : fallbackDateStr ?? '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    return new Date(`${raw}T00:00:00.000Z`);
  }
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

function formatXmlSchema(value: unknown): string {
  const d = parseUtcDate(value);
  return d.toISOString().replace(/\.\d{3}Z$/, '+00:00');
}

export function renderMarkdown(source: string): string {
  // Handle Kramdown inline attribute lists attached to headings, e.g.:
  // ### Oracle
  // {: #oracle-role }
  const withHeadingIds = source.replace(
    /^(#{1,6})\s+(.+?)\r?\n\{:\s*#([\w-]+)\s*\}/gm,
    (_match, hashes: string, headingText: string, id: string) => {
      const level = hashes.length;
      const renderedInline = marked.parseInline(headingText.trim());
      return `<h${level} id="${id}">${renderedInline}</h${level}>\n`;
    },
  );

  // Handle Kramdown markdown="1" HTML wrapper blocks (e.g. <section ... markdown="1">...</section>)
  const withMarkdownBlocks = withHeadingIds.replace(
    /<([a-zA-Z0-9-]+)([^>]*?)\s+markdown="1"([^>]*)>([\s\S]*?)<\/\1>/g,
    (_match, tag: string, before: string, after: string, inner: string) => {
      const innerHtml = renderMarkdown(inner.trim());
      return `<${tag}${before}${after}>\n${innerHtml}\n</${tag}>`;
    },
  );

  return String(marked.parse(withMarkdownBlocks, { async: false }));
}

function createLiquidEngine(config: SiteConfig): Liquid {
  const engine = new Liquid({
    strictFilters: false,
    strictVariables: false,
    timezoneOffset: 0,
  });

  const baseurl = normalizeBaseurl(config.baseurl);
  const siteUrl = (config.url ?? '').replace(/\/+$/, '');

  engine.registerFilter('relative_url', (input: unknown) => {
    const target = String(input ?? '/');
    if (/^https?:\/\//i.test(target)) return target;
    return joinUrl(baseurl, target);
  });

  engine.registerFilter('absolute_url', (input: unknown) => {
    const target = String(input ?? '/');
    if (/^https?:\/\//i.test(target)) return target;
    const relative = joinUrl(baseurl, target);
    return siteUrl ? `${siteUrl}${relative}` : relative;
  });

  engine.registerFilter('slugify', (input: unknown) => slugify(input));

  engine.registerFilter('markdownify', (input: unknown) => {
    return renderMarkdown(String(input ?? '')).trim();
  });

  engine.registerFilter('date_to_xmlschema', (input: unknown) => {
    return formatXmlSchema(input);
  });

  return engine;
}

function extractFirstParagraph(markdown: string): string {
  const paragraphs = markdown
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  return paragraphs[0] ?? '';
}

export function loadSite(rootDir: string): LoadedSite {
  const configPath = path.join(rootDir, '_config.yml');
  const rawConfig = fs.readFileSync(configPath, 'utf8');
  const config = (loadYaml(rawConfig) as SiteConfig) ?? { title: 'Site' };

  const layouts = new Map<string, { layout?: string; template: string }>();
  const layoutsDir = path.join(rootDir, '_layouts');
  if (fs.existsSync(layoutsDir)) {
    for (const file of fs.readdirSync(layoutsDir)) {
      if (!file.endsWith('.html')) continue;
      const name = file.replace(/\.html$/, '');
      const parsed = matter(fs.readFileSync(path.join(layoutsDir, file), 'utf8'));
      layouts.set(name, {
        layout: typeof parsed.data.layout === 'string' ? parsed.data.layout : undefined,
        template: parsed.content,
      });
    }
  }

  const posts: PostItem[] = [];
  const postsDir = path.join(rootDir, '_posts');
  const permalinkTemplate = config.permalink || '/posts/:title/';
  if (fs.existsSync(postsDir)) {
    for (const file of fs.readdirSync(postsDir)) {
      const match = file.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.md$/);
      if (!match) continue;
      const [, fileDate, slug] = match;
      const parsed = matter(fs.readFileSync(path.join(postsDir, file), 'utf8'));
      if (parsed.data.published === false) continue;

      const postDate = parseUtcDate(parsed.data.date, fileDate);
      const url = permalinkTemplate.replace(':title', slug);
      const excerpt =
        typeof parsed.data.excerpt === 'string'
          ? parsed.data.excerpt
          : extractFirstParagraph(parsed.content);

      posts.push({
        slug,
        url,
        title: String(parsed.data.title ?? slug),
        date: postDate,
        description:
          typeof parsed.data.description === 'string' ? parsed.data.description : undefined,
        excerpt,
        layout: typeof parsed.data.layout === 'string' ? parsed.data.layout : 'post',
        contentRaw: parsed.content,
        frontMatter: parsed.data,
      });
    }
  }

  posts.sort((a, b) => b.date.getTime() - a.date.getTime());

  const pages: PageItem[] = [];
  const rootEntries = fs.readdirSync(rootDir);
  for (const file of rootEntries) {
    if (!file.endsWith('.md')) continue;
    if (file.toLowerCase() === 'readme.md') continue;
    const fullPath = path.join(rootDir, file);
    if (!fs.statSync(fullPath).isFile()) continue;
    const parsed = matter(fs.readFileSync(fullPath, 'utf8'));
    if (!parsed.data || Object.keys(parsed.data).length === 0) continue;

    const baseName = file.replace(/\.md$/, '');
    let url =
      typeof parsed.data.permalink === 'string'
        ? parsed.data.permalink
        : baseName === 'index'
          ? '/'
          : `/${baseName}/`;
    if (!url.startsWith('/')) url = `/${url}`;

    pages.push({
      sourcePath: fullPath,
      url,
      title: typeof parsed.data.title === 'string' ? parsed.data.title : undefined,
      layout: typeof parsed.data.layout === 'string' ? parsed.data.layout : 'default',
      contentRaw: parsed.content,
      frontMatter: parsed.data,
    });
  }

  return { config, posts, pages, layouts };
}

function buildSiteContext(site: LoadedSite): Record<string, unknown> {
  return {
    ...site.config,
    time: new Date(),
    posts: site.posts.map((post) => ({
      ...post.frontMatter,
      slug: post.slug,
      url: post.url,
      title: post.title,
      date: post.date,
      description: post.description,
      excerpt: post.excerpt,
    })),
  };
}

async function applyLayouts(
  engine: Liquid,
  site: LoadedSite,
  siteContext: Record<string, unknown>,
  pageContext: Record<string, unknown>,
  layoutName: string | undefined,
  initialContent: string,
): Promise<string> {
  let content = initialContent;
  let currentLayout = layoutName;
  const visited = new Set<string>();

  while (currentLayout && !visited.has(currentLayout)) {
    visited.add(currentLayout);
    const layoutDef = site.layouts.get(currentLayout);
    if (!layoutDef) break;

    content = await engine.parseAndRender(layoutDef.template, {
      site: siteContext,
      page: pageContext,
      content,
    });
    currentLayout = layoutDef.layout;
  }

  return content;
}

export async function renderPage(site: LoadedSite, page: PageItem): Promise<string> {
  const engine = createLiquidEngine(site.config);
  const siteContext = buildSiteContext(site);
  const pageContext: Record<string, unknown> = {
    ...page.frontMatter,
    url: page.url,
    title: page.title,
    layout: page.layout,
  };

  const liquidProcessed = await engine.parseAndRender(page.contentRaw, {
    site: siteContext,
    page: pageContext,
  });

  const htmlContent = renderMarkdown(liquidProcessed);
  return applyLayouts(engine, site, siteContext, pageContext, page.layout, htmlContent);
}

export async function renderPost(site: LoadedSite, post: PostItem): Promise<string> {
  const engine = createLiquidEngine(site.config);
  const siteContext = buildSiteContext(site);
  const postIndex = site.posts.findIndex((p) => p.url === post.url);
  const newerPost = postIndex > 0 ? site.posts[postIndex - 1] : null;
  const olderPost =
    postIndex >= 0 && postIndex < site.posts.length - 1 ? site.posts[postIndex + 1] : null;

  const pageContext: Record<string, unknown> = {
    ...post.frontMatter,
    url: post.url,
    slug: post.slug,
    title: post.title,
    date: post.date,
    description: post.description,
    excerpt: post.excerpt,
    layout: post.layout,
    next: newerPost
      ? { title: newerPost.title, url: newerPost.url, date: newerPost.date }
      : null,
    previous: olderPost
      ? { title: olderPost.title, url: olderPost.url, date: olderPost.date }
      : null,
  };

  const liquidProcessed = await engine.parseAndRender(post.contentRaw, {
    site: siteContext,
    page: pageContext,
  });

  const htmlContent = renderMarkdown(liquidProcessed);
  return applyLayouts(engine, site, siteContext, pageContext, post.layout, htmlContent);
}

export async function renderNotFound(site: LoadedSite, requestedPath: string): Promise<string> {
  const engine = createLiquidEngine(site.config);
  const siteContext = buildSiteContext(site);
  const pageContext: Record<string, unknown> = {
    url: requestedPath,
    title: 'Not Found',
    layout: 'default',
    description: 'The requested page could not be found.',
  };

  const body = `
<div class="swiss-split">
  <section class="swiss-sidebar">
    <div class="sidebar-head">
      <div class="eyebrow-row">
        <span class="signal-mark" aria-hidden="true"></span>
        <span class="eyebrow-label">ERROR // 404</span>
      </div>
      <h1 class="page-title">Not Found</h1>
    </div>
    <p class="sidebar-lead sidebar-lead-muted">The requested route does not exist on this site.</p>
  </section>
  <section class="swiss-content">
    <div class="band-header">
      <span class="band-label">STATUS // 404</span>
      <span class="band-meta">RECOVERY</span>
    </div>
    <div class="article-prose">
      <p>The page you requested could not be found.</p>
      <p><a class="btn-signal" href="/"><span>Return home</span><span aria-hidden="true">→</span></a></p>
    </div>
  </section>
</div>`;

  return applyLayouts(engine, site, siteContext, pageContext, 'default', body);
}
