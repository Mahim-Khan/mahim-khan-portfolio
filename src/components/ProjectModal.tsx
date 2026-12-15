import { useEffect, useRef } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { profile, projectShowcases } from "../content";
import type { Project } from "../content";
import { useI18n } from "../i18n";
import { ProjectGallery } from "./ProjectGallery";
export function ProjectModal({
  project,
  close,
}: {
  project: Project;
  close: () => void;
}) {
  const { t } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const showcase = projectShowcases[project.id];
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    closeButton.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className={`project-dialog ${showcase ? "onubot-dialog" : ""}`}
      aria-labelledby="project-dialog-title"
      onCancel={close}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="dialog-content">
        <button
          ref={closeButton}
          className="icon-button dialog-close"
          onClick={close}
          aria-label={t("Close project details")}
        >
          <X size={21} />
        </button>
        <span className="eyebrow">{t(project.category)}</span>
        <h2 id="project-dialog-title">{t(project.name)}</h2>
        <p className="dialog-role">{t(project.role)}</p>
        <p className="dialog-overview">{t(project.overview)}</p>
        {showcase && (
          <>
            <ProjectGallery
              name={project.name}
              screenshots={showcase.screenshots}
            />
            <div
              className="product-feature-grid"
              aria-label={`${t(project.name)} — ${t("Product capabilities")}`}
            >
              {showcase.features.map((feature) => (
                <div key={feature.title}>
                  <strong>{t(feature.title)}</strong>
                  <p>{t(feature.detail)}</p>
                </div>
              ))}
            </div>
            <p className="product-sources">
              {t("Product details and published screens:")}{" "}
              {showcase.sources.map((source, index) => (
                <span key={source.url}>
                  {index > 0 && ` ${t("and")} `}
                  <a href={source.url} target="_blank" rel="noreferrer">
                    {source.label}
                  </a>
                </span>
              ))}
              .
            </p>
          </>
        )}
        <h3>{t("My contribution")}</h3>
        <ul>
          {project.contributions.map((item) => (
            <li key={item}>
              <Check size={17} />
              <span>{t(item)}</span>
            </li>
          ))}
        </ul>
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag}>{t(tag)}</span>
          ))}
        </div>
        {project.link ? (
          <a
            className="button button-primary"
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            {t(project.linkLabel)}
            <ArrowUpRight size={17} />
          </a>
        ) : (
          <a
            className="button button-primary"
            href={`mailto:${profile.email}?subject=${encodeURIComponent(`Let's talk about ${project.name}`)}`}
          >
            {t("Ask me about this project")}
            <ArrowUpRight size={17} />
          </a>
        )}
      </div>
    </dialog>
  );
}
