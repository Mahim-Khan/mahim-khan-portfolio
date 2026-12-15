import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  AudioLines,
  Box,
  Braces,
  Check,
  CheckCheck,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  Database,
  Download,
  FileText,
  GitBranch,
  Layers3,
  Mail,
  Menu,
  Monitor,
  Network,
  Plus,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Wallet,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  expertise,
  onubotShowcase,
  profile,
  projects,
  projectShowcases,
} from "./content";
import type { Project, ShowcaseScreenshot } from "./content";

function Mark({ small = false }: { small?: boolean }) {
  return (
    <span className={`brand-mark ${small ? "small" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 32 28">
        <path
          d="M2 25V3h5l9 11L25 3h5v22h-6V12l-8 10L8 12v13z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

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

function SystemCanvas() {
  const [active, setActive] = useState(1);
  const layer = systemLayers[active];
  return (
    <div className="system-canvas" aria-label="Explore my engineering stack">
      <div className="canvas-top">
        <span>
          <span className="tiny-spark">✳</span> THE CONNECTED PRODUCT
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
          <span>A useful idea.</span>
          <small>Built into something real.</small>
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
            <span>{label}</span>
            <span className="node-dot" />
          </button>
        ))}
        <span className="canvas-caption">Good software connects the dots.</span>
      </div>
      <div className="layer-detail" aria-live="polite">
        <div className="layer-detail-top">
          <span className="micro-label">{layer.label}</span>
          <ArrowUpRight size={16} />
        </div>
        <h3>{layer.caption}</h3>
        <p>{layer.detail}</p>
        <span className="layer-technologies">{layer.technologies}</span>
      </div>
      <span className="canvas-instruction">
        <span className="tap-dot" /> Select a layer to explore
      </span>
    </div>
  );
}

function HealthcareVisual() {
  const image = onubotShowcase.screenshots[0];
  return (
    <div className="onubot-visual">
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
      />
      <span className="onubot-screen-label">ONUBOT / PRODUCT SCREENS</span>
    </div>
  );
}

function ProjectGallery({
  name,
  screenshots,
}: {
  name: string;
  screenshots: readonly ShowcaseScreenshot[];
}) {
  const [selected, setSelected] = useState(0);
  const screenshot = screenshots[selected];
  return (
    <section
      className="screenshot-gallery"
      aria-label={`${name} product screenshots`}
    >
      <div className="gallery-heading">
        <span className="eyebrow">A CLOSER LOOK</span>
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
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          decoding="async"
        />
        <a
          className="screenshot-expand"
          href={screenshot.fullSize}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${screenshot.title} at full size`}
        >
          <ArrowUpRight size={16} />
          <span>Full size</span>
        </a>
      </div>
      <div className="screenshot-caption" aria-live="polite">
        <strong>{screenshot.title}</strong>
        <a href={screenshot.source} target="_blank" rel="noreferrer">
          {screenshot.credit}
          <ArrowUpRight size={11} />
        </a>
      </div>
      <div className="screenshot-thumbnails" aria-label="Choose a screenshot">
        {screenshots.map((image, index) => (
          <button
            key={image.src}
            className={selected === index ? "is-selected" : ""}
            onClick={() => setSelected(index)}
            aria-label={`Show ${image.title}`}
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

function PublishedAppVisual({ project }: { project: Project }) {
  const showcase = projectShowcases[project.id];
  if (!showcase) return null;
  return (
    <div className={`published-app-visual app-visual-${project.id}`}>
      <span className="published-app-label">PUBLISHED ON GOOGLE PLAY</span>
      <div className="published-app-screens">
        {showcase.screenshots.slice(0, 2).map((image) => (
          <img
            key={image.src}
            src={image.thumbnail}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
      <span className="published-app-caption">FLUTTER / LEAD ENGINEER</span>
    </div>
  );
}

function PaymentVisual() {
  return (
    <div className="payment-visual" aria-hidden="true">
      <div className="payment-grid" />
      <div className="payment-circle" />
      <div className="bank-card">
        <div>
          <span>Everyday wallet</span>
          <Wallet size={20} />
        </div>
        <span className="card-chip">
          <i />
          <i />
          <i />
        </span>
        <strong>•••• &nbsp; •••• &nbsp; 2048</strong>
        <div>
          <span>MADE TO MOVE</span>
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
          A better way to move.<small>Mobile. Connected. Considered.</small>
        </div>
        <CheckCheck size={18} />
      </div>
      <span className="visual-label">INTERFACE CONCEPT</span>
    </div>
  );
}

function AutomationVisual() {
  return (
    <div className="automation-visual" aria-hidden="true">
      <div className="terminal-window">
        <div className="terminal-bar">
          <span>
            <i />
            <i />
            <i />
          </span>
          <small>automation / observer</small>
          <Terminal size={13} />
        </div>
        <div className="terminal-content">
          <p>
            <span>→</span> Listening for events
          </p>
          <p>
            <span>✓</span> Mobile session connected
          </p>
          <p>
            <span>✓</span> Execution trace recorded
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
              <i /> OBSERVE. UNDERSTAND. MAINTAIN.
            </span>
            <AudioLines size={17} />
          </div>
        </div>
      </div>
      <span className="visual-label">ILLUSTRATIVE SYSTEM VIEW</span>
    </div>
  );
}

function ProjectModal({
  project,
  close,
}: {
  project: Project;
  close: () => void;
}) {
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
          aria-label="Close project details"
        >
          <X size={21} />
        </button>
        <span className="eyebrow">{project.category}</span>
        <h2 id="project-dialog-title">{project.name}</h2>
        <p className="dialog-role">{project.role}</p>
        <p className="dialog-overview">{project.overview}</p>
        {showcase && (
          <>
            <ProjectGallery
              name={project.name}
              screenshots={showcase.screenshots}
            />
            <div
              className="product-feature-grid"
              aria-label={`${project.name} product capabilities`}
            >
              {showcase.features.map((feature) => (
                <div key={feature.title}>
                  <strong>{feature.title}</strong>
                  <p>{feature.detail}</p>
                </div>
              ))}
            </div>
            <p className="product-sources">
              Product details and published screens:{" "}
              {showcase.sources.map((source, index) => (
                <span key={source.url}>
                  {index > 0 && " and "}
                  <a href={source.url} target="_blank" rel="noreferrer">
                    {source.label}
                  </a>
                </span>
              ))}
              .
            </p>
          </>
        )}
        <h3>My contribution</h3>
        <ul>
          {project.contributions.map((item) => (
            <li key={item}>
              <Check size={17} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        {project.link ? (
          <a
            className="button button-primary"
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            {project.linkLabel}
            <ArrowUpRight size={17} />
          </a>
        ) : (
          <a
            className="button button-primary"
            href={`mailto:${profile.email}?subject=${encodeURIComponent(`Let's talk about ${project.name}`)}`}
          >
            Ask me about this project
            <ArrowUpRight size={17} />
          </a>
        )}
      </div>
    </dialog>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyFailed(false);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyFailed(true);
    }
  };
  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container nav-container">
          <a className="brand" href="#" aria-label="Mahim Khan, back to top">
            <Mark />
            <span>
              mahim<span className="brand-period">.</span>
            </span>
          </a>
          <nav
            className={`navigation ${menuOpen ? "is-open" : ""}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            <a href="#work" onClick={closeMenu}>
              Work
            </a>
            <a href="#expertise" onClick={closeMenu}>
              Expertise
            </a>
            <a href="#about" onClick={closeMenu}>
              About
            </a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              Let’s talk
              <ArrowUpRight size={15} />
            </a>
          </nav>
          <button
            className="icon-button menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="intro-line">
              <span className="intro-dash" /> FULL-STACK ENGINEER & APPLIED AI
            </div>
            <h1 id="hero-title">
              Good ideas.
              <br />
              Thoughtful code.
              <br />
              <span>Real products.</span>
              <span className="heading-asterisk" aria-hidden="true">
                ✳
              </span>
            </h1>
            <p className="hero-description">
              I’m Mahim. I connect thoughtful interfaces, reliable systems, and
              useful AI to build software that works for people.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work
                <ArrowDownRight size={18} />
              </a>
              <a className="text-link" href={profile.resume} download>
                Download CV
                <Download size={16} />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="portrait-mini">
                <img src="/mahim-khan.jpg" alt="" width="36" height="36" />
              </span>
              <span>
                Currently building at{" "}
                <a
                  href="https://www.anchorblock.ai/"
                  target="_blank"
                  rel="noreferrer"
                >
                  AnchorBlock
                  <ArrowUpRight size={11} />
                </a>
              </span>
            </div>
          </div>
          <div className="hero-art">
            <span className="art-note">
              A little of how I think <ArrowDown size={15} />
            </span>
            <SystemCanvas />
            <span className="art-bottom">
              <span className="status-light" /> FROM INTERFACE TO INFRASTRUCTURE
            </span>
          </div>
        </section>

        <div className="practice-strip container">
          <span className="practice-label">THOUGHTFUL AT EVERY LAYER</span>
          <div>
            <span>
              <Smartphone size={18} /> Mobile & web
            </span>
            <Plus size={13} />
            <span>
              <Sparkles size={18} /> Applied AI
            </span>
            <Plus size={13} />
            <span>
              <Network size={18} /> Connected systems
            </span>
            <Plus size={13} />
            <span>
              <Box size={18} /> Production delivery
            </span>
          </div>
        </div>

        <section
          id="work"
          className="section container"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span /> SELECTED WORK
              </span>
              <h2 id="work-title">
                Different problems.
                <br />
                <span>The same care.</span>
              </h2>
            </div>
            <p>
              Published mobile apps, healthcare, payments,
              <br className="desktop-break" /> and the systems that connect
              them.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article
                className={`project-card project-${project.id}`}
                key={project.id}
              >
                <button
                  className="project-image-button"
                  aria-label={`Read about ${project.name}`}
                  onClick={() => setActiveProject(project)}
                >
                  {project.id === "onubot" ? (
                    <HealthcareVisual />
                  ) : project.id === "muslim-corner" ||
                    project.id === "allah-names" ? (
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
                  <span className="project-category">{project.category}</span>
                  <button
                    className="project-title"
                    onClick={() => setActiveProject(project)}
                  >
                    <h3>{project.name}</h3>
                    <ArrowUpRight size={21} />
                  </button>
                  {(project.id === "muslim-corner" ||
                    project.id === "allah-names") && (
                    <span className="published-role">{project.role}</span>
                  )}
                  <p>{project.description}</p>
                  {project.id === "onubot" && (
                    <div className="featured-highlights">
                      <span>English & Bangla</span>
                      <span>Medical documents</span>
                      <span>Doctor consultations</span>
                    </div>
                  )}
                  <div className="tags">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  {(project.id === "muslim-corner" ||
                    project.id === "allah-names") && (
                    <div className="published-project-links">
                      <button
                        className="text-link"
                        onClick={() => setActiveProject(project)}
                      >
                        Explore the app
                        <ArrowUpRight size={15} />
                      </button>
                      <a href={project.link} target="_blank" rel="noreferrer">
                        Google Play
                        <ArrowUpRight size={12} />
                      </a>
                    </div>
                  )}
                  {project.id === "onubot" && (
                    <div className="featured-project-links">
                      <button
                        className="text-link"
                        onClick={() => setActiveProject(project)}
                      >
                        View project & screenshots
                        <ArrowUpRight size={16} />
                      </button>
                      <a
                        href="https://www.anchorblock.ai/#products"
                        target="_blank"
                        rel="noreferrer"
                      >
                        Featured by AnchorBlock
                        <ArrowUpRight size={11} />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="expertise"
          className="expertise-section section"
          aria-labelledby="expertise-title"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  <span /> WHAT I BRING
                </span>
                <h2 id="expertise-title">
                  A whole-product
                  <br />
                  <span>way of thinking.</span>
                </h2>
              </div>
              <p>
                From what someone taps
                <br className="desktop-break" /> to what happens behind it.
              </p>
            </div>
            <div className="expertise-grid">
              {expertise.map((item, i) => {
                const Icon = [Monitor, Cpu, Layers3][i];
                return (
                  <article
                    className={`expertise-card expertise-${item.kind}`}
                    key={item.label}
                  >
                    <span className="expertise-icon">
                      <Icon size={24} strokeWidth={1.5} />
                    </span>
                    <span className="expertise-label">{item.label}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ul>
                      {item.tags.map((tag) => (
                        <li key={tag}>
                          <span />
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
            <div className="ai-workflow">
              <div className="workflow-heading">
                <div className="workflow-symbol">
                  <Sparkles size={24} />
                </div>
                <div>
                  <span className="eyebrow">AI-ASSISTED. HUMAN-DIRECTED.</span>
                  <h3>Better context. Better building.</h3>
                  <p>
                    1.5 years working with Claude and Codex. I plan the
                    architecture, prepare the project context, and give coding
                    agents a clear direction before implementation.
                  </p>
                </div>
              </div>
              <div className="workflow-path">
                <span>
                  <FileText size={16} /> Understand
                </span>
                <ChevronRight size={14} />
                <span>
                  <GitBranch size={16} /> Architect
                </span>
                <ChevronRight size={14} />
                <span>
                  <Code2 size={16} /> Build
                </span>
              </div>
            </div>
            <div className="engineering-footnote">
              <ShieldCheck size={16} />
              <p>
                Behind the build: JWT authentication, sensitive-data masking,
                atomic transactions, and CI/CD unit tests.
              </p>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="section container about-section"
          aria-labelledby="about-title"
        >
          <div className="about-left">
            <div className="portrait-frame">
              <img
                src="/mahim-khan.jpg"
                alt="Mahim Khan"
                loading="lazy"
                width="460"
                height="460"
              />
              <span className="portrait-caption">
                <span className="status-light" /> THE PERSON BEHIND THE CODE
              </span>
            </div>
            <div className="portrait-note">
              Curious by nature.
              <br />
              An engineer by practice.<span aria-hidden="true">↗</span>
            </div>
          </div>
          <div className="about-copy">
            <span className="eyebrow">
              <span /> A LITTLE ABOUT ME
            </span>
            <h2 id="about-title">
              I like making
              <br />
              <span>the pieces fit.</span>
            </h2>
            <p>
              I’m a software engineer with 3+ years of experience across mobile
              applications, full-stack products, and software testing.
            </p>
            <p>
              I enjoy the space between a product idea and a working system:
              figuring out the architecture, connecting the services, and making
              the experience feel simple.
            </p>
            <div className="experience-list">
              <div className="experience-item">
                <span className="experience-dot current" />
                <div>
                  <span className="experience-date">NOV 2025 — PRESENT</span>
                  <h3>
                    AnchorBlock
                    <ArrowUpRight size={14} />
                  </h3>
                  <p>Full-stack Engineer & Software Engineer in Test</p>
                </div>
              </div>
              <div className="experience-item">
                <span className="experience-dot" />
                <div>
                  <span className="experience-date">MAR 2023 — APR 2025</span>
                  <h3>AgileCrafts LTD</h3>
                  <p>Software Engineer</p>
                </div>
              </div>
            </div>
            <a className="text-link" href={profile.resume} download>
              The full story, on one page
              <Download size={16} />
            </a>
          </div>
        </section>

        <section
          id="contact"
          className="contact-section container"
          aria-labelledby="contact-title"
        >
          <div className="contact-inner">
            <div className="contact-top">
              <span className="eyebrow">LET’S CONNECT</span>
              <span className="contact-spark" aria-hidden="true">
                ✳
              </span>
            </div>
            <h2 id="contact-title">
              Something in mind?
              <br />
              Let’s <span>build it.</span>
              <ArrowUpRight className="contact-arrow" strokeWidth={1.1} />
            </h2>
            <div className="contact-bottom">
              <p>
                A role, a collaboration, or a thoughtful idea.
                <br />
                I’d love to hear about it.
              </p>
              <div className="contact-actions">
                <a
                  className="button button-primary"
                  href={`mailto:${profile.email}`}
                >
                  Say hello
                  <Mail size={17} />
                </a>
                <button className="copy-button" onClick={copyEmail}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span aria-live="polite">
                    {copied
                      ? "Email copied"
                      : copyFailed
                        ? profile.email
                        : "Copy email"}
                  </span>
                </button>
              </div>
            </div>
            {copyFailed && (
              <p className="copy-fallback" role="status">
                Copy isn’t available in this browser. You can select the email
                above or use “Say hello”.
              </p>
            )}
          </div>
        </section>
      </main>
      <footer className="container site-footer">
        <a className="brand footer-brand" href="#" aria-label="Back to top">
          <Mark small />
          <span>mahim.</span>
        </a>
        <span className="footer-note">
          Thoughtfully built, from the first line.
        </span>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
            <ArrowUpRight size={15} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
            <ArrowUpRight size={15} />
          </a>
          <a href="#" className="back-top" aria-label="Back to top">
            <ArrowUpRight size={18} />
          </a>
        </div>
      </footer>
      {activeProject && (
        <ProjectModal
          project={activeProject}
          close={() => setActiveProject(null)}
        />
      )}
    </>
  );
}

export default App;
