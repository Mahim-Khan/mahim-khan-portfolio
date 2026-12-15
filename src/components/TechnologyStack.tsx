import { useI18n } from "../i18n";

const groups = [
  {
    title: "Mobile",
    icons: [
      ["flutter", "Flutter"],
      ["dart", "Dart"],
      ["firebase", "Firebase"],
    ],
  },
  {
    title: "Web & services",
    icons: [
      ["react", "React"],
      ["nextjs", "Next.js"],
      ["typescript", "TypeScript"],
      ["nodejs", "Node.js"],
      ["python", "Python"],
    ],
  },
  {
    title: "Data & delivery",
    icons: [
      ["postgresql", "PostgreSQL"],
      ["redis", "Redis"],
      ["docker", "Docker"],
      ["git", "Git"],
    ],
  },
] as const;

export function TechnologyStack() {
  const { t } = useI18n();
  return (
    <section className="technology-section" aria-labelledby="toolkit-title">
      <div className="toolkit-heading">
        <div>
          <span className="eyebrow">{t("THE TOOLKIT")}</span>
          <h3 id="toolkit-title">{t("Tools I build with.")}</h3>
        </div>
        <p>{t("Chosen for the problem. Connected by architecture.")}</p>
      </div>
      <div className="technology-groups">
        {groups.map((group) => (
          <div className="technology-group" key={group.title}>
            <h4>{t(group.title)}</h4>
            <ul>
              {group.icons.map(([id, name]) => (
                <li key={id} className="technology-card">
                  <img
                    src={`/icons/technology/${id}.svg`}
                    alt=""
                    width="28"
                    height="28"
                    loading="lazy"
                    decoding="async"
                  />
                  <span lang="en">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
