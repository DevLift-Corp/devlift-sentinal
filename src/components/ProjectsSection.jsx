import { useScrollAnimation } from '../hooks/useScrollAnimation';
import projects from '../data/projects';

const statusModifier = (status) =>
  status.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function ProjectsSection() {
  const [titleRef, titleVisible] = useScrollAnimation();
  const [gridRef, gridVisible] = useScrollAnimation();

  return (
    <section className="projects-section" id="projects">
      <div className="projects-section__container">
        <h2
          ref={titleRef}
          className={`projects-section__title animate-on-scroll ${titleVisible ? 'visible' : ''}`}
        >
          What we&apos;ve
          <span className="projects-section__title-highlight"> built.</span>
        </h2>
        <p className="projects-section__subtitle">
          A selection of projects from the DevLift-Corp team. Explore the code or
          try the live demos.
        </p>

        <div ref={gridRef} className="projects-section__grid">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className={`project-card animate-on-scroll ${gridVisible ? 'visible' : ''}`}
              style={{ transitionDelay: `${index * 0.12}s` }}
            >
              <div className="project-card__top">
                <h3 className="project-card__title">{project.title}</h3>
                <span
                  className={`project-card__status project-card__status--${statusModifier(project.status)}`}
                >
                  {project.status}
                </span>
              </div>

              <p className="project-card__summary">{project.summary}</p>

              <ul className="project-card__stack" aria-label="Tech stack">
                {project.stack.map((tech) => (
                  <li key={tech} className="project-card__pill">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="project-card__actions">
                <a
                  className="project-card__link project-card__link--repo"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
                  </svg>
                  GitHub
                </a>

                {project.demoUrl && (
                  <a
                    className="project-card__link project-card__link--live"
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
