"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Download,
  ExternalLink,
  Mail,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import FortniteCanvas3D from "./FortniteCanvas3D";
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
import s from "./FortniteLobby.module.css";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "/Portfolio";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Systems & Desktop",
  "AI / ML",
  "Backend",
  "Full-Stack",
];

function rarityBgClass(rarity: ProjectRarity) {
  switch (rarity) {
    case "Mythic":
      return s.rarityMythicBg;
    case "Legendary":
      return s.rarityLegendaryBg;
    case "Epic":
      return s.rarityEpicBg;
    default:
      return s.rarityRareBg;
  }
}

function stripeClass(rarity: ProjectRarity) {
  switch (rarity) {
    case "Mythic":
      return s.stripeMythic;
    case "Legendary":
      return s.stripeLegendary;
    case "Epic":
      return s.stripeEpic;
    default:
      return s.stripeRare;
  }
}

export function LockerTab({
  selectedProjectId,
  onSelectProject,
}: {
  selectedProjectId: string;
  onSelectProject: (id: string) => void;
}) {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");

  const filtered = PROJECTS.filter(
    (p) => category === "All" || p.category === category
  );
  const selected =
    filtered.find((p) => p.id === selectedProjectId) ??
    filtered[0] ??
    PROJECTS[0];

  return (
    <section className={s.tabStage} aria-label="Locker Loadout">
      <div className={s.tabHeader}>
        <h1 className={s.tabTitle}>Locker · Equipped Builds</h1>
        <div className={s.filterRow} role="group" aria-label="Filter projects">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={s.filterPill}
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className={s.lockerLayout}>
        <div className={s.lockerGrid}>
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              className={`${s.lockerTile} ${rarityBgClass(project.rarity)}`}
              aria-pressed={selected.id === project.id}
              onClick={() => onSelectProject(project.id)}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: 10,
                  color: "#94a3b8",
                }}
              >
                <span>
                  {project.num} · {project.rarity.toUpperCase()}
                </span>
                <span>{project.category}</span>
              </div>
              <div className={s.lockerTileArt}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${BASE}${project.fortniteImage}`}
                  alt={project.name}
                />
              </div>
              <div className={s.lockerTileName}>{project.name}</div>
              <div className={`${s.rarityStripe} ${stripeClass(project.rarity)}`} />
            </button>
          ))}
        </div>

        <aside className={s.inspectStage} aria-label="Item Inspect">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <span className={s.newsTag}>
              {selected.rarity.toUpperCase()} · {selected.role.toUpperCase()}
            </span>
            <span className={s.dragHint}>Drag 3D Item 360°</span>
          </div>

          <FortniteCanvas3D
            mode="item"
            itemId={selected.id}
            rarity={selected.rarity}
            fallbackSrc={`${BASE}${selected.fortniteImage}`}
            alt={selected.name}
            className={s.inspectCanvas}
          />

          <h2 className={s.tabTitle} style={{ fontSize: 26, marginBottom: 6 }}>
            {selected.name}
          </h2>
          {selected.subtitle && (
            <p style={{ margin: "0 0 8px", color: "#24e5ff", fontSize: 13 }}>
              {selected.subtitle}
            </p>
          )}
          <p style={{ margin: "0 0 12px", color: "#cbd5e1", fontSize: 13.5, lineHeight: 1.55 }}>
            {selected.summary}
          </p>

          <div className={s.statList}>
            {selected.powerStats.map((st) => (
              <div key={st.label} className={s.statRow}>
                <span>{st.label}</span>
                <div className={s.xpBarTrack}>
                  <div
                    className={s.xpBarFill}
                    style={{ width: `${st.value}%` }}
                  />
                </div>
                <span style={{ textAlign: "right", color: "#ffd426" }}>
                  {st.value}
                </span>
              </div>
            ))}
          </div>

          <ul className={s.chipRow}>
            {selected.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          <ul className={s.schematicList}>
            {selected.architecture.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>

          <div className={s.actionRow}>
            {selected.live && (
              <a
                href={selected.live}
                target="_blank"
                rel="noopener noreferrer"
                className={s.goldAction}
              >
                <span>Launch Live</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            {selected.source && (
              <a
                href={selected.source}
                target="_blank"
                rel="noopener noreferrer"
                className={s.outlineAction}
              >
                <span>Source Code</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {selected.download && (
              <a
                href={selected.download}
                target="_blank"
                rel="noopener noreferrer"
                className={s.outlineAction}
              >
                <span>Downloads</span>
                <Download size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}

type QuestLineId = "experience" | "education" | "playbook";

export function QuestsTab() {
  const [folder, setFolder] = useState<QuestLineId>("experience");

  return (
    <section className={s.tabStage} aria-label="Quests Log">
      <div className={s.tabHeader}>
        <h1 className={s.tabTitle}>Quests · Career &amp; Build Log</h1>
        <span className={s.claimedStamp}>ALL SEASON QUESTS COMPLETED</span>
      </div>

      <div className={s.splitGrid}>
        <div className={s.folderList} role="group" aria-label="Quest Folders">
          <button
            type="button"
            className={s.folderBtn}
            aria-pressed={folder === "experience"}
            onClick={() => setFolder("experience")}
          >
            Sri Lanka Telecom Questline
          </button>
          <button
            type="button"
            className={s.folderBtn}
            aria-pressed={folder === "education"}
            onClick={() => setFolder("education")}
          >
            Westminster / IIT Academy
          </button>
          <button
            type="button"
            className={s.folderBtn}
            aria-pressed={folder === "playbook"}
            onClick={() => setFolder("playbook")}
          >
            Build Tactics Playbook
          </button>
        </div>

        <div style={{ display: "grid", gap: 12 }}>
          {folder === "experience" &&
            EXPERIENCE.map((exp) => (
              <article key={exp.company} className={s.questCard}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 12,
                    flexWrap: "wrap",
                    marginBottom: 10,
                  }}
                >
                  <div>
                    <span className={s.newsTag}>+50,000 XP · COMPLETED</span>
                    <h2 className={s.tabTitle} style={{ fontSize: 24 }}>
                      {exp.role} — {exp.company}
                    </h2>
                  </div>
                  <span className={s.claimedStamp}>{exp.period}</span>
                </div>
                <ul className={s.schematicList} style={{ marginBottom: 0 }}>
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </article>
            ))}

          {folder === "education" &&
            EDUCATION.map((edu) => (
              <article key={edu.degree} className={s.questCard}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 12,
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <span className={s.newsTag}>ACADEMY QUEST · {edu.period}</span>
                    <h2 className={s.tabTitle} style={{ fontSize: 22 }}>
                      {edu.degree}
                    </h2>
                    <p style={{ margin: "4px 0 6px", color: "#cbd5e1", fontSize: 13 }}>
                      {edu.institution}
                    </p>
                    <p style={{ margin: 0, color: "#24e5ff", fontSize: 12 }}>
                      {edu.detail}
                    </p>
                  </div>
                  <CheckCircle2 size={22} color="#24e5ff" aria-hidden="true" />
                </div>
              </article>
            ))}

          {folder === "playbook" &&
            PLAYBOOK.map((item) => (
              <article key={item.index} className={s.questCard}>
                <span className={s.newsTag}>TACTIC {item.index}</span>
                <h2 className={s.tabTitle} style={{ fontSize: 22, marginBottom: 6 }}>
                  {item.fortniteTitle} · {item.title}
                </h2>
                <p style={{ margin: 0, color: "#cbd5e1", fontSize: 13.5, lineHeight: 1.55 }}>
                  {item.detail}
                </p>
              </article>
            ))}
        </div>
      </div>
    </section>
  );
}

export function BattlePassTab() {
  const [pageIdx, setPageIdx] = useState(0);
  const activeGroup = STACK_GROUPS[pageIdx];

  return (
    <section className={s.tabStage} aria-label="Battle Pass Stack Rewards">
      <div className={s.tabHeader}>
        <div>
          <h1 className={s.tabTitle}>
            Battle Pass · Page {pageIdx + 1}: {activeGroup.fortniteTitle}
          </h1>
          <p style={{ margin: "4px 0 0", color: "#cbd5e1", fontSize: 13 }}>
            {activeGroup.description}
          </p>
        </div>
        <div className={s.filterRow}>
          {STACK_GROUPS.map((g, idx) => (
            <button
              key={g.index}
              type="button"
              className={s.filterPill}
              aria-pressed={pageIdx === idx}
              onClick={() => setPageIdx(idx)}
            >
              Page {idx + 1} · {g.title}
            </button>
          ))}
        </div>
      </div>

      <div className={s.passGrid}>
        {activeGroup.items.map((tech, idx) => (
          <div key={tech} className={s.rewardTile}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span className={s.claimedStamp}>TIER {pageIdx * 8 + idx + 1}</span>
              <Sparkles size={14} color="#ffd426" aria-hidden="true" />
            </div>
            <div
              style={{
                fontFamily: "var(--font-racing), sans-serif",
                fontSize: 22,
                fontStyle: "italic",
                textTransform: "uppercase",
              }}
            >
              {tech}
            </div>
            <div className={s.claimedStamp}>★ CLAIMED</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CareerTab() {
  return (
    <section className={s.tabStage} aria-label="Career Accolades and Tournaments">
      <div className={s.tabHeader}>
        <h1 className={s.tabTitle}>Career · Certifications &amp; Tournaments</h1>
        <span className={s.claimedStamp}>VERIFIED CREDENTIALS</span>
      </div>

      <div className={s.threeColGrid} style={{ marginBottom: 20 }}>
        {CREDENTIALS.map((cred) => (
          <article key={cred.id} className={s.questCard}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span className={s.newsTag}>{cred.issuer.toUpperCase()}</span>
              <ShieldCheck size={18} color="#24e5ff" aria-hidden="true" />
            </div>
            <h2 className={s.tabTitle} style={{ fontSize: 21, marginBottom: 4 }}>
              {cred.title}
            </h2>
            <p style={{ margin: 0, color: "#cbd5e1", fontSize: 13 }}>
              {cred.subtitle}
            </p>
          </article>
        ))}
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        {HIGHLIGHTS.map((item) => (
          <article
            key={item.title}
            className={s.questCard}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Trophy size={22} color="#ffd426" aria-hidden="true" />
              <div>
                <div className={s.claimedStamp}>{item.label}</div>
                <h3 className={s.tabTitle} style={{ fontSize: 21 }}>
                  {item.title}
                </h3>
                <p style={{ margin: "2px 0 0", color: "#cbd5e1", fontSize: 13 }}>
                  {item.text}
                </p>
              </div>
            </div>
            <span className={s.newsTag}>{item.year}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ItemShopTab() {
  const [copied, setCopied] = useState(false);

  const claimBundle = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.open(PROFILE.gmailComposeUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className={s.tabStage} aria-label="Item Shop Contact Bundle">
      <div className={s.tabHeader}>
        <h1 className={s.tabTitle}>Item Shop · Squad Up &amp; Hire</h1>
        <span className={s.claimedStamp}>DAILY ROTATION · 0 V-BUCKS</span>
      </div>

      <div className={s.shopBundle}>
        <div className={s.bundleArt}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE}/images/fortnite/character-skin.svg`}
            alt="Deshan Fernando Cyber-Tech Engineer Skin"
            style={{ height: 270, width: "auto", objectFit: "contain" }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${BASE}/images/fortnite/item-wavedock.svg`}
            alt="WaveDock Mythic Back Bling"
            style={{ height: 150, width: "auto", objectFit: "contain" }}
          />
        </div>

        <div>
          <span className={s.newsTag}>MYTHIC ENGINEER BUNDLE · 0 V-BUCKS</span>
          <h2 className={s.tabTitle} style={{ fontSize: 34, marginBottom: 8 }}>
            {PROFILE.name} — {PROFILE.title}
          </h2>
          <p style={{ margin: "0 0 16px", color: "#cbd5e1", fontSize: 14, lineHeight: 1.6 }}>
            {PROFILE.bio}
          </p>

          <div className={s.actionRow}>
            <a
              href={PROFILE.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={s.goldAction}
            >
              <Mail size={16} aria-hidden="true" />
              <span>Send via Gmail</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button type="button" className={s.outlineAction} onClick={claimBundle}>
              <Award size={16} aria-hidden="true" />
              <span>
                {copied
                  ? "Bundle Claimed! Email Copied"
                  : `Copy Email (${PROFILE.email})`}
              </span>
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className={s.outlineAction}
            >
              <span>GitHub Profile</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a
              href={`${BASE}${PROFILE.cvPath}`}
              target="_blank"
              rel="noopener noreferrer"
              className={s.outlineAction}
            >
              <span>Download CV</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
