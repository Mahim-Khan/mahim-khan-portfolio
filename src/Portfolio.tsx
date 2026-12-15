import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { expertise, profile, projects } from "./content";
import type { Project } from "./content";
import { LanguageSwitcher, useI18n } from "./i18n";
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

export default function Portfolio() {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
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
      setCopyStatus("copied");
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopyStatus("idle"), 2500);
    } catch {
      setCopyStatus("failed");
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
            Mahim Khan
          </a>
          <nav
            className={`navigation ${menuOpen ? "is-open" : ""}`}
            id="main-navigation"
            aria-label={t("Main navigation")}
          >
            <a href="#work" onClick={closeMenu}>
              {t("Work")}
            </a>
            <a href="#about" onClick={closeMenu}>
              {t("Experience")}
            </a>
            <a href="#expertise" onClick={closeMenu}>
              {t("Skills")}
            </a>
            <a href="#contact" onClick={closeMenu}>
              {t("Contact")}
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
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>
      <main id="main">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-role">
              {t("Software engineer based in Bangladesh")}
            </p>
            <h1 id="hero-title">{t("Hi, I’m Mahim Khan.")}</h1>
            <p className="hero-lead">
              {t("I build mobile apps and the systems behind them.")}
            </p>
            <p className="hero-description">
              {t(
                "I work with Flutter, backend services, and applied AI. Over the past 3+ years, I’ve built healthcare, education, and payment software, from mobile screens to production services.",
              )}
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                {t("View my work")}
              </a>
              <a
                className="button button-secondary"
                href={profile.resume}
                download
              >
                {t("Download CV")}
                <Download size={16} />
              </a>
            </div>
            <p className="hero-footnote">
              {t("Currently at")}{" "}
              <a
                href="https://www.anchorblock.ai/"
                target="_blank"
                rel="noreferrer"
              >
                AnchorBlock
                <ArrowUpRight size={13} />
              </a>
            </p>
          </div>
          <figure className="hero-portrait">
            <img
              src="/mahim-khan.jpg"
              alt={t("Mahim Khan")}
              width="460"
              height="460"
              fetchPriority="high"
            />
            <figcaption>
              <span>{t("Full-stack Software Engineer")}</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
                <ArrowUpRight size={14} />
              </a>
            </figcaption>
          </figure>
        </section>

        <section
          id="work"
          className="section container"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="work-title">{t("Selected projects")}</h2>
              <p>{t("Published apps and platforms I’ve worked on.")}</p>
            </div>
            <a
              className="text-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <ArrowUpRight size={16} />
            </a>
          </div>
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
          id="about"
          className="section container experience-section"
          aria-labelledby="experience-title"
        >
          <div className="about-copy">
            <h2 id="experience-title">{t("About & experience")}</h2>
            <p>
              {t(
                "My work spans mobile development, backend integrations, and software testing. At AnchorBlock, I work on Onubot’s patient and doctor workflows, cloud services, and AI features.",
              )}
            </p>
            <p>
              {t(
                "Previously at AgileCrafts, I led development of Muslim Corner and Memorizing 99 Names of Allah, both published on Google Play.",
              )}
            </p>
            <a className="text-link" href={profile.resume} download>
              {t("Download my CV")}
              <Download size={16} />
            </a>
          </div>
          <div className="experience-list">
            <article className="experience-item">
              <p className="experience-date">{t("November 2025 to present")}</p>
              <h3>
                <a
                  href="https://www.anchorblock.ai/"
                  target="_blank"
                  rel="noreferrer"
                >
                  AnchorBlock
                  <ArrowUpRight size={15} />
                </a>
              </h3>
              <p className="experience-role">
                {t("Full-stack Engineer & Software Engineer in Test")}
              </p>
              <p>
                {t(
                  "Flutter application workflows, TypeScript cloud services, and AI-assisted healthcare features.",
                )}
              </p>
            </article>
            <article className="experience-item">
              <p className="experience-date">{t("March 2023 to April 2025")}</p>
              <h3>AgileCrafts LTD</h3>
              <p className="experience-role">{t("Software Engineer")}</p>
              <p>
                {t(
                  "Mobile app development with Flutter, Firebase, PHP, and MySQL. Led delivery of two published Android apps.",
                )}
              </p>
            </article>
          </div>
        </section>

        <section
          id="expertise"
          className="section container"
          aria-labelledby="expertise-title"
        >
          <div className="section-heading">
            <div>
              <h2 id="expertise-title">{t("Technical skills")}</h2>
              <p>{t("The areas I work in and the tools I use.")}</p>
            </div>
          </div>
          <div className="expertise-grid">
            {expertise.map((item) => (
              <article className="expertise-card" key={item.kind}>
                <h3>{t(item.label)}</h3>
                <p>{t(item.description)}</p>
                <ul>
                  {item.tags.map((tag) => (
                    <li key={tag}>{t(tag)}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <TechnologyStack />
        </section>

        <section
          id="contact"
          className="section container contact-section"
          aria-labelledby="contact-title"
        >
          <div>
            <h2 id="contact-title">{t("Get in touch")}</h2>
            <p>
              {t(
                "For engineering roles, project work, or a conversation about something you’re building.",
              )}
            </p>
          </div>
          <div className="contact-details">
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
              <Mail size={19} />
            </a>
            <div className="contact-actions">
              <button className="copy-button" onClick={copyEmail}>
                {copyStatus === "copied" ? (
                  <Check size={16} />
                ) : (
                  <Copy size={16} />
                )}
                <span aria-live="polite">
                  {t(copyStatus === "copied" ? "Email copied" : "Copy email")}
                </span>
              </button>
              <a
                className="text-link"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
                <ArrowUpRight size={15} />
              </a>
            </div>
            {copyStatus === "failed" && (
              <p className="copy-fallback" role="status">
                {t(
                  "Select the email address above to copy it, or click it to open your email app.",
                )}
              </p>
            )}
          </div>
        </section>
      </main>
      <footer className="container site-footer">
        <span>{t("Mahim Khan")}</span>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
            <ArrowUpRight size={14} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
            <ArrowUpRight size={14} />
          </a>
          <a href="#">{t("Back to top")}</a>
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
