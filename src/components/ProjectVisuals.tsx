import {
  ArrowUpRight,
  CheckCheck,
  Wallet,
  Terminal,
  AudioLines,
} from "lucide-react";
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
      <span className="onubot-screen-label">
        {t("ONUBOT / PRODUCT SCREENS")}
      </span>
    </div>
  );
}

export function PublishedAppVisual({ project }: { project: Project }) {
  const { t } = useI18n();
  const showcase = projectShowcases[project.id];
  if (!showcase) return null;
  return (
    <div className={`published-app-visual app-visual-${project.id}`}>
      <span className="published-app-label">
        {t("PUBLISHED ON GOOGLE PLAY")}
      </span>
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
      <span className="published-app-caption">
        {t("FLUTTER / LEAD ENGINEER")}
      </span>
    </div>
  );
}

export function PaymentVisual() {
  const { t } = useI18n();
  return (
    <div className="payment-visual" aria-hidden="true">
      <div className="payment-grid" />
      <div className="payment-circle" />
      <div className="bank-card">
        <div>
          <span>{t("Everyday wallet")}</span>
          <Wallet size={20} />
        </div>
        <span className="card-chip">
          <i />
          <i />
          <i />
        </span>
        <strong>•••• &nbsp; •••• &nbsp; 2048</strong>
        <div>
          <span>{t("MADE TO MOVE")}</span>
          <span className="card-circles">
            <i />
            <i />
          </span>
        </div>
      </div>
      <div className="transfer-pill">
        <span>
          <ArrowUpRight size={18} />
        </span>
        <div>
          {t("A better way to move.")}
          <small>{t("Mobile. Connected. Considered.")}</small>
        </div>
        <CheckCheck size={18} />
      </div>
      <span className="visual-label">{t("INTERFACE CONCEPT")}</span>
    </div>
  );
}

export function AutomationVisual() {
  const { t } = useI18n();
  return (
    <div className="automation-visual" aria-hidden="true">
      <div className="terminal-window">
        <div className="terminal-bar">
          <span>
            <i />
            <i />
            <i />
          </span>
          <small>{t("automation / observer")}</small>
          <Terminal size={13} />
        </div>
        <div className="terminal-content">
          <p>
            <span>→</span> {t("Listening for events")}
          </p>
          <p>
            <span>✓</span> {t("Mobile session connected")}
          </p>
          <p>
            <span>✓</span> {t("Execution trace recorded")}
          </p>
          <div className="terminal-chart">
            {[
              28, 46, 35, 64, 48, 82, 58, 71, 49, 90, 67, 83, 62, 96, 72, 84,
              68, 93, 80, 99,
            ].map((v, i) => (
              <i key={i} style={{ height: `${v}%` }} />
            ))}
          </div>
          <div className="terminal-footer">
            <span>
              <i /> {t("OBSERVE. UNDERSTAND. MAINTAIN.")}
            </span>
            <AudioLines size={17} />
          </div>
        </div>
      </div>
      <span className="visual-label">{t("ILLUSTRATIVE SYSTEM VIEW")}</span>
    </div>
  );
}
