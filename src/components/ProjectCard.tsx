import { ArrowUpRight } from "lucide-react";
import type { Project } from "../content";
import { useI18n } from "../i18n";
import { HealthcareVisual, PublishedAppVisual } from "./ProjectVisuals";

export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const { t } = useI18n();
  return (
    <article
      className={`project-card project-${project.id} ${project.link ? "published-project" : "system-project"}`}
    >
      {project.link && (
        <button
          className="project-image-button"
          aria-label={`${t("Read about")} ${t(project.name)}`}
          onClick={() => onOpen(project)}
        >
          {project.id === "onubot" ? (
            <HealthcareVisual />
          ) : (
            <PublishedAppVisual project={project} />
          )}
        </button>
      )}
      <div className="project-info">
        <span className="project-category">{t(project.category)}</span>
        <h3>
          <button className="project-title" onClick={() => onOpen(project)}>
            {t(project.name)}
            <ArrowUpRight size={19} />
          </button>
        </h3>
        <span className="published-role">{t(project.role)}</span>
        <p>{t(project.description)}</p>
        <div className="tags">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag}>{t(tag)}</span>
          ))}
        </div>
        <div className="project-links">
          <button className="text-link" onClick={() => onOpen(project)}>
            {t("Project details")}
          </button>
          {project.link && (
            <a
              className="text-link"
              href={project.link}
              target="_blank"
              rel="noreferrer"
            >
              Google Play
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
