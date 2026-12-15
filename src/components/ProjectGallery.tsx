import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n";
import type { ShowcaseScreenshot } from "../content";
export function ProjectGallery({
  name,
  screenshots,
}: {
  name: string;
  screenshots: readonly ShowcaseScreenshot[];
}) {
  const { t } = useI18n();
  const [selected, setSelected] = useState(0);
  const screenshot = screenshots[selected];
  return (
    <section
      className="screenshot-gallery"
      aria-label={`${t(name)} — ${t("Product screenshots")}`}
    >
      <div className="gallery-heading">
        <span className="eyebrow">{t("A CLOSER LOOK")}</span>
        <span>
          {selected + 1} / {screenshots.length}
        </span>
      </div>
      <div
        className={`screenshot-stage ${screenshot.height > screenshot.width ? "portrait-screen" : ""}`}
      >
        <img
          key={screenshot.src}
          src={screenshot.src}
          alt={t(screenshot.alt)}
          width={screenshot.width}
          height={screenshot.height}
          decoding="async"
        />
        <a
          className="screenshot-expand"
          href={screenshot.fullSize}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t("Open full-size screenshot")}: ${t(screenshot.title)}`}
        >
          <ArrowUpRight size={16} />
          <span>{t("Full size")}</span>
        </a>
      </div>
      <div className="screenshot-caption" aria-live="polite">
        <strong>{t(screenshot.title)}</strong>
        <a href={screenshot.source} target="_blank" rel="noreferrer">
          {t(screenshot.credit)}
          <ArrowUpRight size={11} />
        </a>
      </div>
      <div
        className="screenshot-thumbnails"
        aria-label={t("Choose a screenshot")}
      >
        {screenshots.map((image, index) => (
          <button
            key={image.src}
            className={selected === index ? "is-selected" : ""}
            onClick={() => setSelected(index)}
            aria-label={`${t("Show screenshot")} ${t(image.title)}`}
            aria-pressed={selected === index}
          >
            <img
              src={image.thumbnail}
              alt=""
              width={image.width}
              height={image.height}
              loading="lazy"
            />
            <span>{index + 1}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
