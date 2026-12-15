import { ArrowUpRight } from "lucide-react";
import type { Project } from "../content";
import { useI18n } from "../i18n";
import {
  HealthcareVisual,
  PublishedAppVisual,
  PaymentVisual,
  AutomationVisual,
} from "./ProjectVisuals";
export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  const { t } = useI18n();
  return (
    <article className={`project-card project-${project.id}`}>
      <button
        className="project-image-button"
        aria-label={`${t("Read about")} ${t(project.name)}`}
        onClick={() => onOpen(project)}
      >
        {project.id === "onubot" ? (
          <HealthcareVisual />
        ) : project.id === "muslim-corner" || project.id === "allah-names" ? (
          <PublishedAppVisual project={project} />
        ) : project.id === "payments" ? (
          <PaymentVisual />
        ) : (
          <AutomationVisual />
        )}
        <span className="project-open">
          <ArrowUpRight size={21} />
        </span>
      </button>
      <div className="project-info">
        <span className="project-category">{t(project.category)}</span>
        <button className="project-title" onClick={() => onOpen(project)}>
          <h3>{t(project.name)}</h3>
          <ArrowUpRight size={21} />
        </button>
        <span className="published-role">{t(project.role)}</span>
        <p>{t(project.description)}</p>
        {project.id === "onubot" && (
          <div className="featured-highlights">
            <span>{t("English & Bangla")}</span>
            <span>{t("Medical documents")}</span>
            <span>{t("Doctor consultations")}</span>
          </div>
        )}
        <div className="tags">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag}>{t(tag)}</span>
          ))}
        </div>
        {(project.id === "muslim-corner" || project.id === "allah-names") && (
          <div className="published-project-links">
            <button className="text-link" onClick={() => onOpen(project)}>
              {t("Explore the app")}
              <ArrowUpRight size={15} />
            </button>
            <a href={project.link} target="_blank" rel="noreferrer">
              {t("Google Play")}
              <ArrowUpRight size={12} />
            </a>
          </div>
        )}
        {project.id === "onubot" && (
          <div className="featured-project-links">
            <button className="text-link" onClick={() => onOpen(project)}>
              {t("View project & screenshots")}
              <ArrowUpRight size={16} />
            </button>
            <a
              href="https://www.anchorblock.ai/#products"
              target="_blank"
              rel="noreferrer"
            >
              {t("Featured by AnchorBlock")}
              <ArrowUpRight size={11} />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
