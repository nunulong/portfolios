export const BLOG_BASE_URL = 'https://nunulong.github.io/ting-blog/';

export const BLOG_FEED_CANDIDATES = [
  'index.xml',
  'posts.json',
  'feed.json',
  'atom.xml',
  'rss.xml',
  'feed.xml',
  'index.json',
];

/**
 * Builds an external blog URL with the active theme preference appended
 * so the standalone ting-blog can stay visually synchronized.
 */
export const buildBlogUrl = (targetUrl = BLOG_BASE_URL, themeMode = 'auto') => {
  try {
    const url = new URL(targetUrl, BLOG_BASE_URL);
    if (themeMode) {
      url.searchParams.set('theme', themeMode);
    }
    return url.toString();
  } catch {
    return BLOG_BASE_URL;
  }
};
