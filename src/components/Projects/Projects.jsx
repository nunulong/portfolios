import React from 'react';
import { ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { projects } from './projectsData';
import './Projects.css';

const Projects = () => {
  return (
    <div className="projects-section-wrap fade-in-up">
      <div className="container">
        {/* Header Bar */}
        <div className="page-intro">
          <span className="page-eyebrow">Portfolio</span>
          <h1>Featured Projects</h1>
          <p>Selected web applications, API integrations, and interactive tools.</p>
        </div>

        {/* Clean Responsive Project Cards Grid */}
        <div className="projects-grid-layout">
          {projects.map((project) => (
            <article key={project.id} className="grid-project-card">
              <div className="grid-card-media">
                <div className="project-browser-bar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="grid-card-img-frame">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="grid-card-img"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="grid-card-content">
                <div className="grid-card-header">
                  <span className="project-category-badge">
                    {project.category}
                  </span>
                  <h2 className="grid-card-title">{project.title}</h2>
                  <p className="grid-card-subtitle">{project.subtitle}</p>
                </div>

                <p className="grid-card-desc">{project.description}</p>

                {project.highlights && project.highlights.length > 0 && (
                  <ul className="project-highlights-list">
                    {project.highlights.map((item) => (
                      <li key={item} className="project-highlight-item">
                        <CheckCircle2 size={14} className="project-highlight-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="project-tech-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-badge">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="grid-card-actions">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline"
                  >
                    <Github size={14} />
                    <span>View Code</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
