"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Download,
  FileText,
  Gamepad2,
  Github,
  Layers,
  Terminal,
  Volume2,
  X,
} from "lucide-react";
import { CREDENTIALS, HIGHLIGHTS } from "./credentialsData";
import {
  EDUCATION,
  EXPERIENCE,
  PLAYBOOK,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectRarity,
  STACK_GROUPS,
} from "./portfolioData";
import s from "./PortfolioApp.module.css";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "/Portfolio";

type ThemeMode = "professional" | "fortnite";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Systems & Desktop",
  "AI / ML",
  "Backend",
  "Full-Stack",
];

const NAV_LINKS = [
  { id: "work", pro: "Work", fn: "Loadout" },
  { id: "experience", pro: "Experience", fn: "Quests" },
  { id: "stack", pro: "Stack", fn: "Inventory" },
  { id: "playbook", pro: "Playbook", fn: "Tactics" },
  { id: "credentials", pro: "Credentials", fn: "Accolades" },
  { id: "contact", pro: "Contact", fn: "Squad Up" },
];

function rarityClass(rarity: ProjectRarity) {
  switch (rarity) {
    case "Mythic":
      return s.rarityMythic;
    case "Legendary":
      return s.rarityLegendary;
    case "Epic":
      return s.rarityEpic;
    default:
      return s.rarityRare;
  }
}

export default function PortfolioApp({
  initialTheme = "professional",
}: {
  initialTheme?: ThemeMode;
}) {
  const [theme, setTheme] = useState<ThemeMode>(initialTheme);
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const [copied, setCopied] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isFn = theme === "fortnite";

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (cmdOpen) {
      setQuery("");
      if (!dialog.open) dialog.showModal();
      inputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [cmdOpen]);

  const navigateTo = (id: string) => {
    setCmdOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const flagship = PROJECTS.find((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured).filter(
    (p) => category === "All" || p.category === category
  );
  const showFlagship =
    flagship && (category === "All" || flagship.category === category);

  type CmdAction = {
    label: string;
    icon: typeof Layers;
    href?: string;
    onSelect?: () => void;
  };

  const cmdActions: CmdAction[] = (
    [
      ...NAV_LINKS.map((item) => ({
        label: `Jump to ${isFn ? item.fn : item.pro}`,
        onSelect: () => navigateTo(item.id),
        icon: Layers,
      })),
      {
        label: `Switch to ${isFn ? "Professional" : "Fortnite"} theme`,
        onSelect: () => {
          setTheme(isFn ? "professional" : "fortnite");
          setCmdOpen(false);
        },
        icon: Gamepad2,
      },
      {
        label: copied ? "Email copied" : `Copy email (${PROFILE.email})`,
        onSelect: () => {
          copyEmail();
          setCmdOpen(false);
        },
        icon: Copy,
      },
      {
        label: "Open WaveDock (AudioSwitch) Live",
        href: "https://audio-switch.vercel.app",
        icon: Volume2,
      },
      {
        label: "Open GitHub Profile",
        href: PROFILE.github,
        icon: Github,
      },
      {
        label: "View Associate SE CV",
        href: `${BASE}${PROFILE.cvPath}`,
        icon: FileText,
      },
    ] as CmdAction[]
  ).filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className={s.page} data-theme={theme}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className={s.topbar}>
        <div className={s.topbarInner}>
          <a href="#top" className={s.brand}>
            <span className={s.brandMark}>{PROFILE.monogram}</span>
            <span>{isFn ? "DF // LOBBY" : PROFILE.name}</span>
          </a>

          <nav className={s.nav} aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {isFn ? link.fn : link.pro}
              </a>
            ))}
          </nav>

          <div className={s.topbarActions}>
            <div className={s.themeSwitch} role="group" aria-label="Theme mode">
              <button
                type="button"
                className={s.themeBtn}
                aria-pressed={theme === "professional"}
                onClick={() => setTheme("professional")}
              >
                Pro
              </button>
              <button
                type="button"
                className={s.themeBtn}
                aria-pressed={theme === "fortnite"}
                onClick={() => setTheme("fortnite")}
              >
                Fortnite
              </button>
            </div>
            <button
              type="button"
              className={s.cmdBtn}
              onClick={() => setCmdOpen(true)}
              aria-label="Open quick navigation"
            >
              <Command size={12} aria-hidden="true" />
              <span>⌘K</span>
            </button>
            <a
              className={s.cvLink}
              href={`${BASE}${PROFILE.cvPath}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>CV</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main id="main-content" className={s.main}>
        {/* Hero */}
        <section id="top" className={s.hero}>
          <div>
            <div className={s.statusPill}>
              <span className={s.statusDot} aria-hidden="true" />
              <span>
                {isFn ? "READY UP · SQUAD OPEN FOR SWE ROLES" : PROFILE.availability}
              </span>
            </div>
            <h1 className={s.heroTitle}>
              {isFn ? PROFILE.fortniteHeadline : PROFILE.headline}
            </h1>
            <p className={s.heroBio}>{PROFILE.bio}</p>
            <div className={s.heroActions}>
              <a href="#work" className={s.primaryBtn}>
                <span>{isFn ? "Inspect Loadout" : "View selected work"}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <button
                type="button"
                className={s.secondaryBtn}
                onClick={copyEmail}
              >
                {copied ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                <span>{copied ? "Email copied" : PROFILE.email}</span>
              </button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className={s.secondaryBtn}
              >
                <Github size={14} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <aside className={s.telemetryBox} aria-label="Engineering profile">
            <div className={s.telemetryRow}>
              <span>{isFn ? "Class" : "Role"}</span>
              <strong>{PROFILE.title}</strong>
            </div>
            <div className={s.telemetryRow}>
              <span>{isFn ? "Last Match" : "Recent"}</span>
              <strong>SWE Intern · Sri Lanka Telecom</strong>
            </div>
            <div className={s.telemetryRow}>
              <span>{isFn ? "Mythic Item" : "Flagship"}</span>
              <strong>WaveDock (AudioSwitch)</strong>
            </div>
            <div className={s.telemetryRow}>
              <span>{isFn ? "Server" : "Location"}</span>
              <strong>{PROFILE.location}</strong>
            </div>
          </aside>
        </section>

        {/* Work */}
        <section id="work" className={s.section}>
          <div className={s.sectionHead}>
            <div>
              <span className={s.kicker}>
                {isFn ? "01 / LOCKER & LOADOUT" : "01 / SELECTED WORK"}
              </span>
              <h2 className={s.sectionTitle}>
                {isFn ? "Equipped Builds" : "Built & Shipped Systems"}
              </h2>
            </div>
            <div className={s.filters} role="group" aria-label="Filter projects">
              {CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={s.filterBtn}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {showFlagship && flagship && (
            <article className={s.flagship}>
              <div className={s.cardMeta}>
                <span className={s.flagshipBadge}>
                  <i aria-hidden="true" />
                  {isFn
                    ? `MYTHIC DROP · ${flagship.num}`
                    : `FLAGSHIP BUILD · ${flagship.num}`}
                </span>
                {isFn ? (
                  <span className={`${s.rarityBadge} ${rarityClass(flagship.rarity)}`}>
                    {flagship.rarity}
                  </span>
                ) : (
                  <span>{flagship.role}</span>
                )}
              </div>

              <div className={s.flagshipGrid}>
                <div>
                  <h3 className={s.cardTitle}>{flagship.name}</h3>
                  {flagship.subtitle && (
                    <p className={s.cardSubtitle}>{flagship.subtitle}</p>
                  )}
                  <p className={s.cardDesc}>{flagship.summary}</p>

                  <ul className={s.tagList}>
                    {flagship.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  <details className={s.details}>
                    <summary>
                      <span>Architecture &amp; implementation</span>
                      <span>+</span>
                    </summary>
                    <ul>
                      {flagship.architecture.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </details>

                  <div className={s.cardLinks}>
                    {flagship.live && (
                      <a
                        href={flagship.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Live simulator</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    {flagship.source && (
                      <a
                        href={flagship.source}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Source code</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    {flagship.download && (
                      <a
                        href={flagship.download}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Downloads (.exe / .deb)</span>
                        <Download size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <div className={s.rackPreview} aria-hidden="true">
                  <div className={s.rackHeader}>
                    <span>{isFn ? "MYTHIC AUDIO RACK" : "WAVEDOCK TELEMETRY"}</span>
                    <span>WIN / LINUX</span>
                  </div>
                  <div className={s.rackPill}>
                    <div className={s.rackPillLeft}>
                      <span className={s.rackDot} />
                      <span>AUX ↔ BLUETOOTH</span>
                    </div>
                    <span>1-CLICK</span>
                  </div>
                  <ul className={s.rackSpecs}>
                    <li>
                      <span>Windows Engine</span>
                      <span>Core Audio + WASAPI</span>
                    </li>
                    <li>
                      <span>Linux Engine</span>
                      <span>PipeWire / PulseAudio</span>
                    </li>
                    <li>
                      <span>Loopback Sync</span>
                      <span>0–350 ms FIFO</span>
                    </li>
                    <li>
                      <span>Idle CPU</span>
                      <span>~0% when paused</span>
                    </li>
                    <li>
                      <span>Updates</span>
                      <span>SHA-256 verified</span>
                    </li>
                  </ul>
                </div>
              </div>
            </article>
          )}

          <div className={s.projectGrid}>
            {otherProjects.map((project) => (
              <article key={project.id} className={s.projectCard}>
                <div>
                  <div className={s.cardMeta}>
                    <span>
                      {project.num} · {project.category.toUpperCase()}
                    </span>
                    {isFn ? (
                      <span
                        className={`${s.rarityBadge} ${rarityClass(project.rarity)}`}
                      >
                        {project.rarity}
                      </span>
                    ) : (
                      <span>{project.role}</span>
                    )}
                  </div>
                  <h3 className={s.cardTitle}>{project.name}</h3>
                  <p className={s.cardDesc}>{project.summary}</p>
                  <ul className={s.tagList}>
                    {project.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <details className={s.details}>
                    <summary>
                      <span>Implementation details</span>
                      <span>+</span>
                    </summary>
                    <ul>
                      {project.architecture.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </details>

                  <div className={s.cardLinks}>
                    {project.source && (
                      <a
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Source code</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>Live deployment</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    {!project.source && !project.live && (
                      <span className={s.mutedLabel}>
                        Architecture &amp; systems build
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className={s.section}>
          <div className={s.sectionHead}>
            <div>
              <span className={s.kicker}>
                {isFn ? "02 / CAREER QUESTS" : "02 / EXPERIENCE & EDUCATION"}
              </span>
              <h2 className={s.sectionTitle}>
                {isFn ? "Battle Log & Training" : "Background"}
              </h2>
            </div>
          </div>

          <div className={s.twoCol}>
            <div className={s.panel}>
              {EXPERIENCE.map((exp) => (
                <div key={exp.company}>
                  <div className={s.expHeader}>
                    <h3>{exp.role}</h3>
                    <span>{exp.period}</span>
                  </div>
                  <div className={s.expSub}>
                    {exp.company} · {exp.location}
                  </div>
                  <ul className={s.bulletList}>
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className={s.panel}>
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className={s.eduItem}>
                  <h4>{edu.degree}</h4>
                  <p>{edu.institution}</p>
                  <span>
                    {edu.period} · {edu.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stack */}
        <section id="stack" className={s.section}>
          <div className={s.sectionHead}>
            <div>
              <span className={s.kicker}>
                {isFn ? "03 / INVENTORY SLOTS" : "03 / TECHNICAL STACK"}
              </span>
              <h2 className={s.sectionTitle}>
                {isFn ? "Active Loadout" : "Core Capabilities"}
              </h2>
            </div>
          </div>

          <div className={s.stackGrid}>
            {STACK_GROUPS.map((group) => (
              <div key={group.index} className={s.stackCard}>
                <span className={s.stackIndex}>{group.index}</span>
                <h3>{isFn ? group.fortniteTitle : group.title}</h3>
                <p>{group.description}</p>
                <ul className={s.tagList}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Playbook */}
        <section id="playbook" className={s.section}>
          <div className={s.sectionHead}>
            <div>
              <span className={s.kicker}>
                {isFn ? "04 / BUILD TACTICS" : "04 / ENGINEERING PLAYBOOK"}
              </span>
              <h2 className={s.sectionTitle}>
                {isFn ? "How I Play the Zone" : "How I Build"}
              </h2>
            </div>
          </div>

          <div className={s.stackGrid}>
            {PLAYBOOK.map((item) => (
              <div key={item.index} className={s.stackCard}>
                <span className={s.stackIndex}>{item.index}</span>
                <h3>{isFn ? item.fortniteTitle : item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Credentials & Highlights */}
        <section id="credentials" className={s.section}>
          <div className={s.sectionHead}>
            <div>
              <span className={s.kicker}>
                {isFn ? "05 / ACCOLADES & TOURNAMENTS" : "05 / CREDENTIALS & COMPETITIONS"}
              </span>
              <h2 className={s.sectionTitle}>Certifications &amp; Events</h2>
            </div>
          </div>

          <div className={s.credGrid}>
            {CREDENTIALS.map((cred) => (
              <div key={cred.id} className={s.credCard}>
                <span className={s.kicker}>
                  {cred.issuer} · {cred.category}
                </span>
                <h3>{cred.title}</h3>
                <p>{cred.subtitle}</p>
              </div>
            ))}
          </div>

          <div className={s.highlightList}>
            {HIGHLIGHTS.map((item) => (
              <div key={item.title} className={s.highlightRow}>
                <span className={s.yearTag}>{item.year}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
                <span className={s.kicker}>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className={s.section}>
          <div className={s.contactBox}>
            <div>
              <span className={s.kicker}>
                {isFn ? "06 / SQUAD UP" : "06 / NEXT"}
              </span>
              <h2>
                {isFn
                  ? "Ready for the next Victory Royale."
                  : "Let's build something solid."}
              </h2>
              <p>
                Open to Associate &amp; Junior Software Engineer opportunities.
              </p>
            </div>
            <div className={s.heroActions}>
              <button
                type="button"
                className={s.primaryBtn}
                onClick={copyEmail}
              >
                {copied ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                <span>{copied ? "Copied!" : PROFILE.email}</span>
              </button>
              <a
                href={`${BASE}${PROFILE.cvPath}`}
                target="_blank"
                rel="noopener noreferrer"
                className={s.secondaryBtn}
              >
                <FileText size={14} aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <span>
          {PROFILE.name} · {isFn ? "Fortnite Lobby Edition" : "Software Engineer"}
        </span>
        <span>Built with Next.js · Static Export</span>
      </footer>

      <dialog
        ref={dialogRef}
        className={s.dialog}
        onCancel={() => setCmdOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setCmdOpen(false);
        }}
        aria-label="Quick navigation"
      >
        <div className={s.dialogSearch}>
          <Terminal size={16} aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section or switch theme..."
            aria-label="Search commands"
          />
          <button
            type="button"
            onClick={() => setCmdOpen(false)}
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>
        <div className={s.dialogList}>
          {cmdActions.map((action) =>
            action.href ? (
              <a
                key={action.label}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className={s.dialogItem}
                onClick={() => setCmdOpen(false)}
              >
                <span className={s.dialogItemLeft}>
                  <action.icon size={15} aria-hidden="true" />
                  <span>{action.label}</span>
                </span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : (
              <button
                key={action.label}
                type="button"
                className={s.dialogItem}
                onClick={action.onSelect}
              >
                <span className={s.dialogItemLeft}>
                  <action.icon size={15} aria-hidden="true" />
                  <span>{action.label}</span>
                </span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            )
          )}
        </div>
      </dialog>
    </div>
  );
}
