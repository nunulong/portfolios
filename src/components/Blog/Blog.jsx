import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  RefreshCw,
  Rss,
  Search,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { BLOG_BASE_URL, buildBlogUrl } from '../../data/blogConfig';
import { useBlogFeed } from '../../hooks/useBlogFeed';
import { formatPostDate } from '../../utils/blogFeed';
import './Blog.css';

const Blog = () => {
  const { mode } = useTheme();
  const { posts, feedSourceUrl, loading, refresh } = useBlogFeed();
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState('All');

  const allTags = useMemo(() => {
    const tagSet = new Set();
    posts.forEach((post) => {
      post.tags.forEach((tag) => tagSet.add(tag));
    });
    return ['All', ...Array.from(tagSet)];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTag = activeTag === 'All' || post.tags.includes(activeTag);
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [posts, query, activeTag]);

  const externalBlogUrl = buildBlogUrl(BLOG_BASE_URL, mode);

  return (
    <div className="blog-wrapper fade-in-up">
      <div className="container">
        <div className="page-intro">
          <span className="page-eyebrow">Writing &amp; Notes</span>
          <h1>Engineering Blog</h1>
          <p>
            Technical deep-dives, debugging logs, and project notes published on{' '}
            <a
              href={externalBlogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="blog-inline-link"
            >
              ting-blog
            </a>
            .
          </p>

          <div className="blog-header-actions">
            <a
              href={externalBlogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>Open Full Blog</span>
              <ArrowUpRight size={16} />
            </a>

            {feedSourceUrl && (
              <a
                href={feedSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <Rss size={15} />
                <span>Feed</span>
              </a>
            )}
          </div>
        </div>

        {loading && (
          <div className="blog-grid" aria-label="Loading blog posts">
            {[0, 1, 2].map((item) => (
              <div key={item} className="blog-card blog-skeleton-card">
                <div className="skeleton-line skeleton-sm" />
                <div className="skeleton-line skeleton-lg" />
                <div className="skeleton-line skeleton-md" />
                <div className="skeleton-line skeleton-md" />
              </div>
            ))}
          </div>
        )}

        {!loading && posts.length > 0 && (
          <>
            <div className="blog-toolbar">
              <div className="blog-search-box">
                <Search size={16} className="blog-search-icon" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles by title, topic, or tag..."
                  aria-label="Search blog articles"
                  className="blog-search-input"
                />
              </div>

              <button
                type="button"
                onClick={refresh}
                className="btn btn-subtle blog-refresh-btn"
                title="Refresh feed"
              >
                <RefreshCw size={14} />
                <span>Refresh</span>
              </button>
            </div>

            {allTags.length > 1 && (
              <div className="blog-tags-filter" role="tablist" aria-label="Filter posts by tag">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    role="tab"
                    aria-selected={activeTag === tag}
                    onClick={() => setActiveTag(tag)}
                    className={`blog-filter-pill ${activeTag === tag ? 'active' : ''}`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}

            {filteredPosts.length > 0 ? (
              <div className="blog-grid">
                {filteredPosts.map((post) => (
                  <article key={post.id} className="blog-card">
                    <div className="blog-card-meta">
                      {post.date && (
                        <span className="blog-meta-item">
                          <Calendar size={13} />
                          <span>{formatPostDate(post.date)}</span>
                        </span>
                      )}
                      {post.readTime && (
                        <span className="blog-meta-item">
                          <Clock size={13} />
                          <span>{post.readTime}</span>
                        </span>
                      )}
                    </div>

                    <h2 className="blog-card-title">
                      <a
                        href={buildBlogUrl(post.url, mode)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {post.title}
                      </a>
                    </h2>

                    {post.summary && <p className="blog-card-summary">{post.summary}</p>}

                    {post.tags.length > 0 && (
                      <div className="blog-card-tags">
                        {post.tags.map((tag) => (
                          <span key={tag} className="blog-tag-chip">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="blog-card-footer">
                      <a
                        href={buildBlogUrl(post.url, mode)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="blog-read-link"
                      >
                        <span>Read Article</span>
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="blog-empty-card">
                <p>No articles matched &ldquo;{query}&rdquo;.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setActiveTag('All');
                  }}
                  className="btn btn-outline"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </>
        )}

        {!loading && posts.length === 0 && (
          <div className="blog-fallback-card">
            <div className="blog-fallback-icon">
              <BookOpen size={24} />
            </div>
            <h2>Read Directly on ting-blog</h2>
            <p className="blog-fallback-desc">
              My articles are published on my standalone blog at{' '}
              <code>nunulong.github.io/ting-blog</code>. Once an RSS/Atom or JSON feed
              (<code>posts.json</code>, <code>feed.json</code>, <code>atom.xml</code>, or{' '}
              <code>rss.xml</code>) is published there, latest articles will automatically
              sync right onto this page.
            </p>
            <div className="blog-fallback-actions">
              <a
                href={externalBlogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>Visit ting-blog</span>
                <ArrowUpRight size={16} />
              </a>
              <button type="button" onClick={refresh} className="btn btn-outline">
                <RefreshCw size={15} />
                <span>Retry Feed</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
