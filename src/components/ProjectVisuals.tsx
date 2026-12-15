import { onubotShowcase, projectShowcases } from "../content";
import type { Project } from "../content";
import { useI18n } from "../i18n";

export function HealthcareVisual() {
  const { t } = useI18n();
  const image = onubotShowcase.screenshots[0];
  return (
    <div className="onubot-visual">
      <img
        src={image.src}
        alt={t(image.alt)}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

export function PublishedAppVisual({ project }: { project: Project }) {
  const { t } = useI18n();
  const showcase = projectShowcases[project.id];
  if (!showcase) return null;
  return (
    <div className={`published-app-visual app-visual-${project.id}`}>
      <div className="published-app-screens">
        {showcase.screenshots.slice(0, 2).map((image) => (
          <img
            key={image.src}
            src={image.thumbnail}
            alt={t(image.alt)}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
    </div>
  );
}
