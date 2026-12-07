"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeftRight,
  Crown,
  FileText,
  MessageSquare,
  Plus,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import FortniteCanvas3D from "./FortniteCanvas3D";
import {
  DAILY_QUESTS,
  LOBBY_NEWS,
  PROFILE,
  PROJECTS,
} from "./portfolioData";
import s from "./FortniteLobby.module.css";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "/Portfolio";

export type LobbyTab =
  | "PLAY"
  | "LOCKER"
  | "QUESTS"
  | "BATTLE PASS"
  | "CAREER"
  | "ITEM SHOP";

const TABS: LobbyTab[] = [
  "PLAY",
  "LOCKER",
  "QUESTS",
  "BATTLE PASS",
  "CAREER",
  "ITEM SHOP",
];

const EMOTES = [
  "Zero-Unplug Audio Ready!",
  "40% Faster Enterprise APIs!",
  "GG — Ready to Squad Up!",
];

export default function FortniteLobby({
  onSwitchToPro,
}: {
  onSwitchToPro: () => void;
}) {
  const [activeTab, setActiveTab] = useState<LobbyTab>("PLAY");
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    PROJECTS[0].id
  );
  const [newsIndex, setNewsIndex] = useState(0);
  const [emoteIndex, setEmoteIndex] = useState(0);
  const [readyState, setReadyState] = useState<
    "idle" | "matching" | "found"
  >("idle");

  const cycleTab = useCallback(
    (dir: -1 | 1) => {
      setActiveTab((prev) => {
        const idx = TABS.indexOf(prev);
        return TABS[(idx + dir + TABS.length) % TABS.length];
      });
    },
    []
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key.toLowerCase() === "q") cycleTab(-1);
      if (e.key.toLowerCase() === "e") cycleTab(1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cycleTab]);

  const handlePlayReady = () => {
    if (readyState !== "idle") return;
    setReadyState("matching");
    setTimeout(() => {
      setReadyState("found");
      setTimeout(() => {
        setReadyState("idle");
        setActiveTab("LOCKER");
      }, 650);
    }, 750);
  };

  const news = LOBBY_NEWS[newsIndex];

  return (
    <div className={s.lobbyRoot}>
      <div
        className={s.backdrop}
        style={{ backgroundImage: `url(${BASE}/images/fortnite/lobby-bg.svg)` }}
        aria-hidden="true"
      />

      {/* Top Fortnite HUD Bar */}
      <header className={s.hudBar}>
        <div className={s.tabBar} role="tablist" aria-label="Fortnite Lobby Navigation">
          <span className={s.keyHint} aria-hidden="true">
            Q
          </span>
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              className={s.navTab}
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
            >
              <span>{tab}</span>
            </button>
          ))}
          <span className={s.keyHint} aria-hidden="true">
            E
          </span>
        </div>

        <div className={s.hudRight}>
          <div className={s.statPill} title="Season Level">
            <Zap size={13} color="#ffd426" aria-hidden="true" />
            <span>LVL 99</span>
          </div>
          <div className={s.statPill} title="Battle Stars">
            <Sparkles size={13} color="#24e5ff" aria-hidden="true" />
            <span>450</span>
          </div>
          <div className={s.statPill} title="V-Bucks">
            <span className={s.vbuckIcon}>V</span>
            <span>2,800</span>
          </div>
          <button
            type="button"
            className={s.proSwitchBtn}
            onClick={onSwitchToPro}
          >
            <ArrowLeftRight size={13} aria-hidden="true" />
            <span>Pro Mode</span>
          </button>
          <a
            href={`${BASE}${PROFILE.cvPath}`}
            target="_blank"
            rel="noopener noreferrer"
            className={s.cvPill}
          >
            <FileText size={13} aria-hidden="true" />
            <span>CV</span>
          </a>
        </div>
      </header>

      <main className={s.stage}>
        {activeTab === "PLAY" ? (
          <section className={s.playGrid} aria-label="Lobby Island">
            {/* Left HUD: News + Daily Quests */}
            <div className={s.leftHud}>
              <article className={s.newsCard}>
                <span className={s.newsTag}>{news.tag}</span>
                <div className={s.newsPreview}>
                  <div className={s.newsImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`${BASE}${news.image}`}
                      alt={news.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </div>
                  <h3>{news.title}</h3>
                </div>
                <p>{news.body}</p>
                <div className={s.newsFoot}>
                  <div className={s.newsDots}>
                    {LOBBY_NEWS.map((item, idx) => (
                      <button
                        key={item.title}
                        type="button"
                        className={s.newsDot}
                        aria-current={idx === newsIndex ? "true" : undefined}
                        aria-label={`News slide ${idx + 1}`}
                        onClick={() => setNewsIndex(idx)}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    className={s.cyanBtn}
                    onClick={() => {
                      setSelectedProjectId(news.projectId);
                      setActiveTab("LOCKER");
                    }}
                  >
                    Inspect in Locker
                  </button>
                </div>
              </article>

              <aside className={s.questMini} aria-label="Daily Quests">
                <h2 className={s.panelHeading}>Daily Engineering Quests</h2>
                {DAILY_QUESTS.map((quest) => (
                  <div key={quest.title} className={s.miniQuestRow}>
                    <div className={s.miniQuestTop}>
                      <span>{quest.title}</span>
                      <span className={s.xpBadge}>{quest.xp}</span>
                    </div>
                    <div className={s.xpBarTrack}>
                      <div
                        className={s.xpBarFill}
                        style={{ width: "100%" }}
                      />
                    </div>
                  </div>
                ))}
              </aside>
            </div>

            {/* Center 3D Character Pedestal */}
            <div className={s.centerStage}>
              <div className={s.nameplate}>
                <div className={s.crownBanner}>
                  <Crown size={16} color="#ffd426" aria-hidden="true" />
                  <span>[SWE] {PROFILE.name} · UNREAL</span>
                </div>
                <button
                  type="button"
                  className={s.emoteBubble}
                  onClick={() =>
                    setEmoteIndex((i) => (i + 1) % EMOTES.length)
                  }
                >
                  <MessageSquare
                    size={11}
                    style={{ display: "inline", marginRight: 6 }}
                    aria-hidden="true"
                  />
                  {EMOTES[emoteIndex]}
                </button>
              </div>

              <div className={s.pedestalRow}>
                <button
                  type="button"
                  className={s.squadSlot}
                  onClick={() => setActiveTab("ITEM SHOP")}
                >
                  <Plus size={20} aria-hidden="true" />
                  <span>INVITE RECRUITER</span>
                </button>

                <FortniteCanvas3D
                  mode="pedestal"
                  fallbackSrc={`${BASE}/images/fortnite/character-skin.svg`}
                  alt="Cyber-Tech Software Engineer 3D Pedestal"
                  className={s.canvasWrap}
                />

                <button
                  type="button"
                  className={s.squadSlot}
                  onClick={() => setActiveTab("CAREER")}
                >
                  <Trophy size={20} aria-hidden="true" />
                  <span>TOURNAMENTS &amp; CERTS</span>
                </button>
              </div>
              <span className={s.dragHint}>
                Drag 3D Character to Rotate 360° · Click Emote Bubble
              </span>
            </div>

            {/* Right Matchmaking Dock */}
            <div className={s.rightHud}>
              <div className={s.modeCard}>
                <small>RANKED · FULL-STACK &amp; SYSTEMS</small>
                <h3>Battle Royale</h3>
                <p>
                  {PROFILE.location} · Open to Associate &amp; Junior Software
                  Engineer squads.
                </p>
              </div>

              {readyState !== "idle" && (
                <div className={s.matchStatus}>
                  {readyState === "matching"
                    ? "QUEUING... FINDING SERVER..."
                    : "MATCH FOUND! DROPPING INTO LOCKER..."}
                </div>
              )}

              <button
                type="button"
                className={s.playBtn}
                onClick={handlePlayReady}
              >
                <span>
                  {readyState === "idle" ? "PLAY / LOADOUT" : "READY!"}
                </span>
              </button>
            </div>
          </section>
        ) : (
          <section className={s.tabStage}>
            <div className={s.tabHeader}>
              <h1 className={s.tabTitle}>
                {activeTab} · Selected Item: {selectedProjectId}
              </h1>
              <button
                type="button"
                className={s.cyanBtn}
                onClick={() => setActiveTab("PLAY")}
              >
                Back to Lobby
              </button>
            </div>
            <p>
              {activeTab} view loading in next PR slice. Use the top tabs or
              press Q / E to return to PLAY.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
