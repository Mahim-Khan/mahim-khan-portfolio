import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Box,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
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
  X,
} from "lucide-react";
import { expertise, profile, projects } from "./content";
import type { Project } from "./content";
import { LanguageSwitcher, useI18n } from "./i18n";
import { Mark } from "./components/Mark";
import { SystemCanvas } from "./components/SystemCanvas";
import { TechnologyStack } from "./components/TechnologyStack";
import { ProjectCard } from "./components/ProjectCard";
import { ProjectModal } from "./components/ProjectModal";

const projectFilters = [
  { id: "all", label: "All work" },
  { id: "apps", label: "Published apps" },
  { id: "systems", label: "Platforms & systems" },
] as const;
type ProjectFilter = (typeof projectFilters)[number]["id"];
function matchesFilter(project: Project, filter: ProjectFilter) {
  return (
    filter === "all" || (filter === "apps" ? !!project.link : !project.link)
  );
}
function App() {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [filter, setFilter] = useState<ProjectFilter>("all");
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
        {t("Skip to content")}
      </a>
      <header className="site-header">
        <div className="container nav-container">
          <a
            className="brand"
            href="#"
            aria-label={t("Mahim Khan, back to top")}
          >
            <Mark />
            <span>
              {t("mahim")}
              <span className="brand-period">.</span>
            </span>
          </a>
          <nav
            className={`navigation ${menuOpen ? "is-open" : ""}`}
            id="main-navigation"
            aria-label={t("Main navigation")}
          >
            <a href="#work" onClick={closeMenu}>
              {t("Work")}
            </a>
            <a href="#expertise" onClick={closeMenu}>
              {t("Expertise")}
            </a>
            <a href="#about" onClick={closeMenu}>
              {t("About")}
            </a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              {t("Let’s talk")}
              <ArrowUpRight size={15} />
            </a>
          </nav>
          <LanguageSwitcher />
          <button
            className="icon-button menu-toggle"
            aria-label={t(menuOpen ? "Close navigation" : "Open navigation")}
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
            <div className="hero-identity">
              <img src="/mahim-khan.jpg" alt="" width="52" height="52" />
              <div>
                <strong>{t("Mahim Khan")}</strong>
                <span>{t("Software engineer · Bangladesh")}</span>
              </div>
            </div>
            <div className="intro-line">
              <span className="intro-dash" />{" "}
              {t("FULL-STACK ENGINEER & APPLIED AI")}
            </div>
            <h1 id="hero-title">
              {t("Thoughtful apps.")}
              <br />
              {t("Connected systems.")}
              <br />
              <span>{t("Useful AI.")}</span>
            </h1>
            <p className="hero-description">
              {t(
                "I build Flutter apps, full-stack products, and AI experiences — from architecture to production. 3+ years turning product requirements into working software.",
              )}
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                {t("Explore my work")}
                <ArrowDownRight size={18} />
              </a>
              <a className="text-link" href={profile.resume} download>
                {t("Download CV")}
                <Download size={16} />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="status-light" aria-hidden="true" />
              <span>
                {t("Currently building at")}{" "}
                <a
                  href="https://www.anchorblock.ai/"
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("AnchorBlock")}
                  <ArrowUpRight size={11} />
                </a>
              </span>
            </div>
          </div>
          <div className="hero-art">
            <span className="art-note">
              {t("A little of how I think")}
              <ArrowDown size={15} />
            </span>
            <SystemCanvas />
            <span className="art-bottom">
              <span className="status-light" />{" "}
              {t("FROM INTERFACE TO INFRASTRUCTURE")}
            </span>
          </div>
        </section>

        <div className="practice-strip container">
          <span className="practice-label">
            {t("THOUGHTFUL AT EVERY LAYER")}
          </span>
          <div>
            <span>
              <Smartphone size={18} /> {t("Mobile & web")}
            </span>
            <Plus size={13} />
            <span>
              <Sparkles size={18} /> {t("Applied AI")}
            </span>
            <Plus size={13} />
            <span>
              <Network size={18} /> {t("Connected systems")}
            </span>
            <Plus size={13} />
            <span>
              <Box size={18} /> {t("Production delivery")}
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
                <span /> {t("SELECTED WORK")}
              </span>
              <h2 id="work-title">
                {t("Built for people.")}
                <br />
                <span>{t("Backed by engineering.")}</span>
              </h2>
            </div>
            <p>
              {t("Published mobile apps, healthcare, payments,")}
              <br className="desktop-break" />{" "}
              {t("and the systems that connect them.")}
            </p>
          </div>
          <div className="work-toolbar">
            <div
              className="project-filters"
              role="group"
              aria-label={t("Filter projects")}
            >
              {projectFilters.map(({ id, label }) => (
                <button
                  key={id}
                  aria-pressed={filter === id}
                  onClick={() => setFilter(id)}
                >
                  {t(label)}
                  <span>
                    {
                      projects.filter((project) => matchesFilter(project, id))
                        .length
                    }
                  </span>
                </button>
              ))}
            </div>
            <span className="work-note">
              {t("Explore the build, not just the cover.")}
            </span>
          </div>
          <div className="project-grid">
            {projects
              .filter((project) => matchesFilter(project, filter))
              .map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={setActiveProject}
                />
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
                  <span /> {t("WHAT I BRING")}
                </span>
                <h2 id="expertise-title">
                  {t("A whole-product")}
                  <br />
                  <span>{t("way of thinking.")}</span>
                </h2>
              </div>
              <p>
                {t("From what someone taps")}
                <br className="desktop-break" />{" "}
                {t("to what happens behind it.")}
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
                    <span className="expertise-label">{t(item.label)}</span>
                    <h3>{t(item.title)}</h3>
                    <p>{t(item.description)}</p>
                    <ul>
                      {item.tags.map((tag) => (
                        <li key={tag}>
                          <span />
                          {t(tag)}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
            <TechnologyStack />
            <div className="ai-workflow">
              <div className="workflow-heading">
                <div className="workflow-symbol">
                  <Sparkles size={24} />
                </div>
                <div>
                  <span className="eyebrow">
                    {t("AI-ASSISTED. HUMAN-DIRECTED.")}
                  </span>
                  <h3>{t("Better context. Better building.")}</h3>
                  <p>
                    {t(
                      "1.5 years working with Claude and Codex. I plan the architecture, prepare the project context, and give coding agents a clear direction before implementation.",
                    )}
                  </p>
                </div>
              </div>
              <div className="workflow-path">
                <span>
                  <FileText size={16} /> {t("Understand")}
                </span>
                <ChevronRight size={14} />
                <span>
                  <GitBranch size={16} /> {t("Architect")}
                </span>
                <ChevronRight size={14} />
                <span>
                  <Code2 size={16} /> {t("Build")}
                </span>
              </div>
            </div>
            <div className="engineering-footnote">
              <ShieldCheck size={16} />
              <p>
                {t(
                  "Behind the build: JWT authentication, sensitive-data masking, atomic transactions, and CI/CD unit tests.",
                )}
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
                alt={t("Mahim Khan")}
                loading="lazy"
                width="460"
                height="460"
              />
              <span className="portrait-caption">
                <span className="status-light" />{" "}
                {t("THE PERSON BEHIND THE CODE")}
              </span>
            </div>
            <div className="portrait-note">
              {t("Curious by nature.")}
              <br />
              {t("An engineer by practice.")}
              <span aria-hidden="true">↗</span>
            </div>
          </div>
          <div className="about-copy">
            <span className="eyebrow">
              <span /> {t("A LITTLE ABOUT ME")}
            </span>
            <h2 id="about-title">
              {t("I like making")}
              <br />
              <span>{t("the pieces fit.")}</span>
            </h2>
            <p>
              {t(
                "I’m a software engineer with 3+ years of experience across mobile applications, full-stack products, and software testing.",
              )}
            </p>
            <p>
              {t(
                "I enjoy the space between a product idea and a working system: figuring out the architecture, connecting the services, and making the experience feel simple.",
              )}
            </p>
            <div className="experience-list">
              <div className="experience-item">
                <span className="experience-dot current" />
                <div>
                  <span className="experience-date">
                    {t("NOV 2025 — PRESENT")}
                  </span>
                  <h3>
                    <a
                      href="https://www.anchorblock.ai/"
                      target="_blank"
                      rel="noreferrer"
                    >
                      AnchorBlock
                      <ArrowUpRight size={14} />
                    </a>
                  </h3>
                  <p>{t("Full-stack Engineer & Software Engineer in Test")}</p>
                </div>
              </div>
              <div className="experience-item">
                <span className="experience-dot" />
                <div>
                  <span className="experience-date">
                    {t("MAR 2023 — APR 2025")}
                  </span>
                  <h3>{t("AgileCrafts LTD")}</h3>
                  <p>{t("Software Engineer")}</p>
                </div>
              </div>
            </div>
            <a className="text-link" href={profile.resume} download>
              {t("Download my CV")}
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
              <span className="eyebrow">{t("LET’S CONNECT")}</span>
              <span className="contact-spark" aria-hidden="true">
                ✳
              </span>
            </div>
            <h2 id="contact-title">
              {t("Something in mind?")}
              <br />
              {t("Let’s")} <span>{t("build it.")}</span>
              <ArrowUpRight className="contact-arrow" strokeWidth={1.1} />
            </h2>
            <div className="contact-bottom">
              <p>
                {t("A role, a collaboration, or a thoughtful idea.")}
                <br />
                {t("I’d love to hear about it.")}
              </p>
              <div className="contact-actions">
                <a
                  className="button button-primary"
                  href={`mailto:${profile.email}`}
                >
                  {t("Say hello")}
                  <Mail size={17} />
                </a>
                <button className="copy-button" onClick={copyEmail}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span aria-live="polite">
                    {copied
                      ? t("Email copied")
                      : copyFailed
                        ? profile.email
                        : t("Copy email")}
                  </span>
                </button>
              </div>
            </div>
            {copyFailed && (
              <p className="copy-fallback" role="status">
                {t(
                  "Copy isn’t available in this browser. You can select the email above or use “Say hello”.",
                )}
              </p>
            )}
          </div>
        </section>
      </main>
      <footer className="container site-footer">
        <a
          className="brand footer-brand"
          href="#"
          aria-label={t("Back to top")}
        >
          <Mark small />
          <span>{t("mahim.")}</span>
        </a>
        <span className="footer-note">
          {t("Built with care. Available in English & বাংলা.")}
        </span>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            {t("GitHub")}
            <ArrowUpRight size={15} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            {t("LinkedIn")}
            <ArrowUpRight size={15} />
          </a>
          <a href="#" className="back-top" aria-label={t("Back to top")}>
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
