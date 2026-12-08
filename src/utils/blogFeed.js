import { BLOG_BASE_URL, BLOG_FEED_CANDIDATES } from '../data/blogConfig';

let cachedFeed = null;

const stripHtml = (raw = '') => {
  if (!raw) return '';
  if (typeof DOMParser !== 'undefined') {
    const doc = new DOMParser().parseFromString(raw, 'text/html');
    return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
  }
  return raw.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
};

const truncateText = (text = '', maxLength = 155) => {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}...`;
};

const resolvePostUrl = (rawUrl) => {
  if (!rawUrl) return BLOG_BASE_URL;
  try {
    return new URL(rawUrl, BLOG_BASE_URL).toString();
  } catch {
    return BLOG_BASE_URL;
  }
};

const normalizeDate = (value) => {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
};

export const formatPostDate = (isoDate) => {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

const estimateReadTime = (text = '') => {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words < 40) return null;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
};

const parseJsonFeed = (rawText) => {
  const data = JSON.parse(rawText);
  const list = Array.isArray(data)
    ? data
    : Array.isArray(data.items)
      ? data.items
      : Array.isArray(data.posts)
        ? data.posts
        : [];

  return list
    .map((item, idx) => {
      const title = (item.title || '').trim();
      if (!title) return null;
      const bodyText = stripHtml(item.content_text || item.content_html || item.summary || item.excerpt || item.description || '');
      const rawTags = Array.isArray(item.tags) ? item.tags : Array.isArray(item.categories) ? item.categories : [];
      return {
        id: String(item.id || item.url || item.link || idx),
        title,
        url: resolvePostUrl(item.url || item.link || item.permalink),
        date: normalizeDate(item.date_published || item.date || item.published || item.updated),
        summary: truncateText(stripHtml(item.summary || item.excerpt || bodyText)),
        tags: rawTags.map((t) => String(t).trim()).filter(Boolean).slice(0, 4),
        readTime: item.readTime || estimateReadTime(bodyText),
      };
    })
    .filter(Boolean);
};

const parseXmlFeed = (rawText) => {
  if (typeof DOMParser === 'undefined') return [];
  const doc = new DOMParser().parseFromString(rawText, 'application/xml');
  if (doc.querySelector('parsererror')) return [];

  // Atom format (<entry>)
  const atomEntries = Array.from(doc.querySelectorAll('entry'));
  if (atomEntries.length > 0) {
    return atomEntries
      .map((entry, idx) => {
        const title = entry.querySelector('title')?.textContent?.trim();
        if (!title) return null;
        const linkEl =
          entry.querySelector('link[rel="alternate"]') ||
          entry.querySelector('link[href]') ||
          entry.querySelector('link');
        const href = linkEl?.getAttribute('href') || linkEl?.textContent?.trim();
        const dateVal =
          entry.querySelector('published')?.textContent ||
          entry.querySelector('updated')?.textContent;
        const rawSummary =
          entry.querySelector('summary')?.textContent ||
          entry.querySelector('content')?.textContent ||
          '';
        const cleanBody = stripHtml(rawSummary);
        const tags = Array.from(entry.querySelectorAll('category'))
          .map((cat) => cat.getAttribute('term') || cat.textContent)
          .map((t) => (t ? t.trim() : ''))
          .filter(Boolean)
          .slice(0, 4);

        return {
          id: entry.querySelector('id')?.textContent?.trim() || href || String(idx),
          title,
          url: resolvePostUrl(href),
          date: normalizeDate(dateVal),
          summary: truncateText(cleanBody),
          tags,
          readTime: estimateReadTime(cleanBody),
        };
      })
      .filter(Boolean);
  }

  // RSS 2.0 format (<item>)
  const rssItems = Array.from(doc.querySelectorAll('item'));
  return rssItems
    .map((item, idx) => {
      const title = item.querySelector('title')?.textContent?.trim();
      if (!title) return null;
      const href = item.querySelector('link')?.textContent?.trim();
      const dateVal = item.querySelector('pubDate')?.textContent;
      const rawDesc =
        item.querySelector('description')?.textContent ||
        item.querySelector('encoded')?.textContent ||
        '';
      const cleanBody = stripHtml(rawDesc);
      const tags = Array.from(item.querySelectorAll('category'))
        .map((cat) => cat.textContent?.trim())
        .filter(Boolean)
        .slice(0, 4);

      return {
        id: item.querySelector('guid')?.textContent?.trim() || href || String(idx),
        title,
        url: resolvePostUrl(href),
        date: normalizeDate(dateVal),
        summary: truncateText(cleanBody),
        tags,
        readTime: estimateReadTime(cleanBody),
      };
    })
    .filter(Boolean);
};

const getFetchBase = () => {
  if (import.meta.env.DEV) {
    return '/ting-blog/';
  }
  return BLOG_BASE_URL;
};

export const fetchBlogPosts = async ({ force = false } = {}) => {
  if (!force && cachedFeed) {
    return cachedFeed;
  }

  const base = getFetchBase();

  for (const candidate of BLOG_FEED_CANDIDATES) {
    const fetchUrl = `${base}${candidate}`;
    try {
      const response = await fetch(fetchUrl, {
        headers: { Accept: 'application/json, application/xml, text/xml, text/plain' },
      });
      if (!response.ok) continue;

      const text = await response.text();
      const trimmed = text.trim();
      if (!trimmed || trimmed.startsWith('<!DOCTYPE html') || trimmed.startsWith('<html')) {
        continue;
      }

      const posts = candidate.endsWith('.json') || trimmed.startsWith('{') || trimmed.startsWith('[')
        ? parseJsonFeed(trimmed)
        : parseXmlFeed(trimmed);

      if (posts.length > 0) {
        const sorted = [...posts].sort((a, b) => {
          if (!a.date && !b.date) return 0;
          if (!a.date) return 1;
          if (!b.date) return -1;
          return new Date(b.date) - new Date(a.date);
        });
        cachedFeed = {
          posts: sorted,
          feedSourceUrl: `${BLOG_BASE_URL}${candidate}`,
        };
        return cachedFeed;
      }
    } catch {
      // Try next candidate feed format
    }
  }

  return { posts: [], feedSourceUrl: null };
};
