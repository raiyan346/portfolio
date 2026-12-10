import { useId, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiExternalLink, FiGithub, FiImage, FiX } from 'react-icons/fi';
import { projects } from '../../data/portfolioData';
import { useTheme } from '../../hooks/useTheme';
import Folder from '../ui/Folder';
import SectionHeading from '../ui/SectionHeading';
import './Projects.css';

function ProjectLinks({ project }) {
  return (
    <>
      {project.github && (
        <a
          className="project-link"
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub repository for ${project.title}`}
        >
          <FiGithub aria-hidden="true" />
          <span>GitHub</span>
        </a>
      )}
      {project.live && (
        <a
          className="project-link project-link--live"
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open live project for ${project.title}`}
        >
          <span>{project.category?.toLowerCase() === 'ui' ? 'Prototype' : 'Live project'}</span>
          <FiExternalLink aria-hidden="true" />
        </a>
      )}
    </>
  );
}

function ProjectThumbnail({ project, compact = false }) {
  const [failedThumbnail, setFailedThumbnail] = useState(null);

  if (project.thumbnail && project.thumbnail !== failedThumbnail) {
    return (
      <img
        className="project-thumbnail"
        src={project.thumbnail}
        alt={compact ? '' : project.thumbnailAlt || `${project.title} screenshot`}
        loading={compact ? 'lazy' : undefined}
        onError={() => setFailedThumbnail(project.thumbnail)}
      />
    );
  }

  return (
    <div className="project-thumbnail project-thumbnail--placeholder">
      <span className="project-thumbnail-icon"><FiImage aria-hidden="true" /></span>
      {!compact && <span>Screenshot coming soon</span>}
    </div>
  );
}

function ProjectCategory({ category }) {
  if (!category) return null;

  return (
    <span className="project-category">
      {category.toLowerCase() === 'ui' ? 'UI Design' : category}
    </span>
  );
}

function ProjectCard({ project, onOpen }) {
  const [hovered, setHovered] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const { theme } = useTheme();

  return (
    <motion.article
      className="project-card"
      style={{ '--project-accent': project.color }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <div className="project-card-surface">
        <div className="project-card-header">
          <ProjectCategory category={project.category} />
          <div className="project-actions">
            <ProjectLinks project={project} />
          </div>
        </div>

        <div className="project-folder-scene" aria-hidden="true" inert>
          <Folder
            className="project-folder"
            color={project.color}
            theme={theme}
            paperColor="#d8d8e2"
            size={0.74}
            tabPosition="left"
            layout="stack"
            open={hovered || keyboardFocused}
            intro={false}
            tilt={0}
            bounce={0.62}
            draggable={false}
            zoomOnClick={false}
            closeOnOutsideClick={false}
          >
            <ProjectThumbnail key="preview" project={project} compact />
            <span key="back-sheet" className="project-folder-sheet" />
          </Folder>
        </div>

        <div className="project-card-footer">
          <h3>
            <button
              type="button"
              className="project-card-trigger"
              aria-haspopup="dialog"
              onFocus={event => setKeyboardFocused(event.currentTarget.matches(':focus-visible'))}
              onBlur={() => setKeyboardFocused(false)}
              onClick={event => {
                event.currentTarget.focus({ preventScroll: true });
                onOpen(project);
              }}
            >
              {project.title}
            </button>
          </h3>
          <span className="project-card-arrow" aria-hidden="true"><FiArrowRight /></span>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectPreview({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    closeRef.current.focus({ preventScroll: true });
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby={titleId}
      style={{ '--project-accent': project.color }}
      onClose={onClose}
      data-lenis-prevent
    >
      <div className="project-dialog-header">
        <ProjectCategory category={project.category} />
        <h3 id={titleId}>{project.title}</h3>
        <div className="project-actions">
          <ProjectLinks project={project} />
          <button
            ref={closeRef}
            type="button"
            className="project-link project-dialog-close"
            aria-label="Close project preview"
            onClick={() => dialogRef.current.close()}
          >
            <FiX aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="project-dialog-body">
        <div className="project-dialog-thumbnail">
          <ProjectThumbnail project={project} />
        </div>
        <div className="project-dialog-info">
          <p>{project.description}</p>
          {Boolean(project.tech?.length) && (
            <div className="project-stack">
              <h4>Tech stack</h4>
              <ul>
                {project.tech.map(tech => <li key={tech}>{tech}</li>)}
              </ul>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-pad">
      <div className="section-container">
        <div className="projects-heading">
          <SectionHeading
            tag="Projects"
            title="Things I've Built"
            description="A selection of academic and side projects across design and development."
            centered
          />
        </div>

        <div className="projects-grid">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />
          ))}
        </div>

        {selectedProject && (
          <ProjectPreview project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </div>
    </section>
  );
}
