import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-clean">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-copy">
            &copy; {year} Ting Wang
          </div>
          <span className="footer-divider" aria-hidden="true">&middot;</span>
          <span className="footer-tagline">Crafted with React &amp; Vite</span>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/about" className="footer-nav-link">About</Link>
          <Link to="/projects" className="footer-nav-link">Projects</Link>
          <Link to="/skills" className="footer-nav-link">Skills</Link>
          <Link to="/blog" className="footer-nav-link">Blog</Link>
          <Link to="/contact" className="footer-nav-link">Contact</Link>
        </nav>

        <div className="footer-socials">
          <a
            href="https://github.com/nunulong"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="GitHub Profile"
          >
            <Github size={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/ting-wang-3125a74b/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={17} />
          </a>
          <a
            href="mailto:felix.wang.1026@gmail.com"
            className="footer-social-link"
            aria-label="Email Contact"
          >
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
