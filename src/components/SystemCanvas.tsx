import { useState } from "react";
import {
  ArrowUpRight,
  Smartphone,
  Sparkles,
  Braces,
  Database,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useI18n } from "../i18n";
import { Mark } from "./Mark";
const systemLayers: {
  id: string;
  label: string;
  icon: LucideIcon;
  caption: string;
  detail: string;
  technologies: string;
}[] = [
  {
    id: "interface",
    label: "Interface",
    icon: Smartphone,
    caption: "Start with the person.",
    detail:
      "Flutter experiences with clean architecture, predictable state, and responsive interactions.",
    technologies: "Flutter · Riverpod · BLoC",
  },
  {
    id: "intelligence",
    label: "Intelligence",
    icon: Sparkles,
    caption: "Make intelligence useful.",
    detail:
      "Streamed conversations, purposeful model routing, and context that makes the next response better.",
    technologies: "Genkit · Gemini · DeepSeek",
  },
  {
    id: "services",
    label: "Services",
    icon: Braces,
    caption: "Connect the moving parts.",
    detail:
      "API integrations, persistent WebSocket connections, and signed authentication for connected products.",
    technologies: "TypeScript · Node.js · Django",
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    icon: Database,
    caption: "Give the product a foundation.",
    detail:
      "Relational data, Redis caching, atomic writes, and containerized cloud deployments.",
    technologies: "PostgreSQL · Redis · AWS",
  },
];
export function SystemCanvas() {
  const { t } = useI18n();
  const [active, setActive] = useState(1);
  const layer = systemLayers[active];
  return (
    <div
      className="system-canvas"
      aria-label={t("Explore my engineering stack")}
    >
      <div className="canvas-top">
        <span>
          <span className="tiny-spark">✳</span> {t("THE CONNECTED PRODUCT")}
        </span>
        <span className="canvas-dots">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="system-drawing">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="product-core">
          <div className="core-symbol">
            <Mark small />
          </div>
          <span>{t("A useful idea.")}</span>
          <small>{t("Built into something real.")}</small>
        </div>
        <svg
          className="connector-lines"
          viewBox="0 0 500 285"
          aria-hidden="true"
        >
          <path d="M250 135L108 65M250 135L393 65M250 135L108 222M250 135L393 222" />
        </svg>
        {systemLayers.map(({ id, label, icon: Icon }, i) => (
          <button
            key={id}
            className={`system-node node-${i} ${active === i ? "active" : ""}`}
            onClick={() => setActive(i)}
            aria-pressed={active === i}
          >
            <span className="node-icon">
              <Icon size={20} strokeWidth={1.7} />
            </span>
            <span>{t(label)}</span>
            <span className="node-dot" />
          </button>
        ))}
        <span className="canvas-caption">
          {t("Good software connects the dots.")}
        </span>
      </div>
      <div className="layer-detail" aria-live="polite">
        <div className="layer-detail-top">
          <span className="micro-label">{t(layer.label)}</span>
          <ArrowUpRight size={16} />
        </div>
        <h3>{t(layer.caption)}</h3>
        <p>{t(layer.detail)}</p>
        <span className="layer-technologies">{layer.technologies}</span>
      </div>
      <span className="canvas-instruction">
        <span className="tap-dot" /> {t("Select a layer to explore")}
      </span>
    </div>
  );
}
