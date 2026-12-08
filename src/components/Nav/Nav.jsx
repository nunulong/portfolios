import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import './Nav.css';

const RESUME_URL =
  'https://docs.google.com/document/d/1bR3q7Yl94M_iFColMktUy24fWwgioBxB/edit?usp=drive_link&ouid=107575394346975930226&rtpof=true&sd=true';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

const Nav = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setMobileOpen((prev) => !prev);
  const closeMenu = () => setMobileOpen(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="navbar">
      <div className="container nav-container">
        {/* Brand */}
        <Link to="/" className="nav-brand" onClick={closeMenu}>
          <span className="nav-brand-mark" aria-hidden="true">TW</span>
          <span>Ting Wang</span>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation">
          <ul className="nav-links-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={13} className="nav-external-icon" />
                  </a>
                ) : (
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? 'active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="nav-actions">
          <div className="nav-desktop-theme">
            <ThemeToggle />
          </div>

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline nav-resume-btn"
          >
            <FileText size={14} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={toggleMenu}
            className="nav-mobile-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-nav-panel ${mobileOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-items">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mobile-nav-item-link"
                  onClick={closeMenu}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={16} />
                </a>
              ) : (
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `mobile-nav-item-link ${isActive ? 'active' : ''}`
                  }
                  onClick={closeMenu}
                >
                  {item.label}
                </NavLink>
              )}
            </li>
          ))}
        </ul>

        <div className="mobile-nav-footer">
          <div className="mobile-theme-row">
            <span className="mobile-theme-label">Appearance</span>
            <ThemeToggle showLabels />
          </div>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mobile-resume-btn"
            onClick={closeMenu}
          >
            <FileText size={15} />
            <span>View Resume</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Nav;
