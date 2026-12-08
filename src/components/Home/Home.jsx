import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  ExternalLink,
  Github,
  Layout,
  Server,
  Terminal,
  BookOpen,
  Calendar,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { BLOG_BASE_URL, buildBlogUrl } from '../../data/blogConfig';
import { useBlogFeed } from '../../hooks/useBlogFeed';
import { formatPostDate } from '../../utils/blogFeed';
import { projects } from '../Projects/projectsData';
import './Home.css';

const RESUME_URL =
  'https://docs.google.com/document/d/1bR3q7Yl94M_iFColMktUy24fWwgioBxB/edit?usp=drive_link&ouid=107575394346975930226&rtpof=true&sd=true';

const CORE_STACK = ['React', 'TypeScript', 'JavaScript (ES6+)', 'Node.js', 'Python', 'Java'];

const PILLARS = [
  {
    icon: Layout,
    title: 'Front-End Architecture',
    description:
      'Responsive, accessible interfaces in React and modern CSS with sharp attention to typography and usability.',
  },
  {
    icon: Server,
    title: 'Back-End & Data',
    description:
      'RESTful API integrations and structured data pipelines powered by Node.js, Python, Java, MySQL, and MongoDB.',
  },
  {
    icon: Terminal,
    title: 'Engineering Rigor',
    description:
      'Grounded in data structures, systematic troubleshooting, and clear documentation for long-term maintainability.',
  },
];

const Home = () => {
  const featuredProjects = projects.filter((project) => project.featured);
  const { mode } = useTheme();
  const { posts, loading: blogLoading } = useBlogFeed();
  const latestPosts = posts.slice(0, 3);
  const externalBlogUrl = buildBlogUrl(BLOG_BASE_URL, mode);

  return (
    <div className="home-page fade-in-up">
      {/* Hero Section */}
      <section className="home-hero-wrap">
        <div className="home-hero-backdrop" aria-hidden="true" />
        <div className="container home-hero-content">
          <div className="status-pill">
            <span className="status-dot-ping" aria-hidden="true" />
            <span>Full-Stack Software Engineer</span>
          </div>

          <h1 className="home-title">
            Hi, I&apos;m <span className="gradient-text">Ting Wang</span>
          </h1>

          <p className="home-description">
            Building clean, performant, and user-friendly web applications — bridging
            thoughtful front-end craft with dependable back-end engineering.
          </p>

          <div className="home-actions">
            <Link to="/projects" className="btn btn-primary">
              <span>View Projects</span>
              <ArrowRight size={16} />
            </Link>

            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <FileText size={16} />
              <span>My Resume</span>
            </a>

            <Link to="/contact" className="btn btn-subtle">
              <span>Contact Me</span>
            </Link>
          </div>

          <div className="home-stack-strip" aria-label="Core technologies">
            {CORE_STACK.map((tech) => (
              <span key={tech} className="home-stack-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Core Focus Bento */}
      <section className="home-section">
        <div className="container">
          <div className="home-pillars-grid">
            {PILLARS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="home-pillar-card">
                <div className="home-pillar-icon">
                  <Icon size={20} />
                </div>
                <h2 className="home-pillar-title">{title}</h2>
                <p className="home-pillar-desc">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section className="home-section home-featured-section">
        <div className="container">
          <div className="home-section-head">
            <div>
              <span className="home-section-kicker">Selected Work</span>
              <h2 className="home-section-title">Featured Projects</h2>
            </div>
            <Link to="/projects" className="home-view-all-link">
              <span>All Projects</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-featured-grid">
            {featuredProjects.map((project) => (
              <article key={project.id} className="home-featured-card">
                <div className="home-featured-media">
                  <div className="browser-chrome" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="home-featured-img-wrap">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="home-featured-img"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="home-featured-body">
                  <span className="home-featured-category">{project.category}</span>
                  <h3 className="home-featured-title">{project.title}</h3>
                  <p className="home-featured-desc">{project.subtitle}</p>

                  <div className="home-featured-tags">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="home-featured-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="home-featured-links">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary home-featured-btn"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline home-featured-btn"
                    >
                      <Github size={14} />
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Blog Preview / Callout */}
          {!blogLoading && latestPosts.length > 0 ? (
            <div className="home-blog-posts-wrap">
              <div className="home-section-head">
                <div>
                  <span className="home-section-kicker">Writing</span>
                  <h2 className="home-section-title">Latest from Blog</h2>
                </div>
                <Link to="/blog" className="home-view-all-link">
                  <span>All Articles</span>
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="home-blog-posts-grid">
                {latestPosts.map((post) => (
                  <a
                    key={post.id}
                    href={buildBlogUrl(post.url, mode)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="home-blog-post-card"
                  >
                    {post.date && (
                      <span className="home-blog-post-date">
                        <Calendar size={12} />
                        <span>{formatPostDate(post.date)}</span>
                      </span>
                    )}
                    <h3 className="home-blog-post-title">{post.title}</h3>
                    {post.summary && (
                      <p className="home-blog-post-summary">{post.summary}</p>
                    )}
                    <span className="home-blog-post-cta">
                      <span>Read on ting-blog</span>
                      <ArrowUpRight size={14} />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <div className="home-blog-banner">
              <div className="home-blog-banner-copy">
                <div className="home-blog-icon">
                  <BookOpen size={18} />
                </div>
                <div>
                  <h3>Engineering Notes &amp; Blog</h3>
                  <p>Writing about web development, problem solving, and lessons learned along the way.</p>
                </div>
              </div>
              <div className="home-blog-banner-actions">
                <Link to="/blog" className="btn btn-subtle">
                  <span>Blog Hub</span>
                  <ArrowRight size={14} />
                </Link>
                <a
                  href={externalBlogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <span>Visit Blog</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
