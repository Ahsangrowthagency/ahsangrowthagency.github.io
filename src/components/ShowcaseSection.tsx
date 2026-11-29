"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { buildWhatsAppUrl, formatWhatsAppMessage } from "@/data/siteConfig";
import { WhatsAppLogo } from "./BrandIcons";
import { Reveal } from "./Reveal";

interface TrackMeter {
  label: string;
  valueLabel: string;
  percent: number;
}

interface ReelChapter {
  id: string;
  index: string;
  metric: string;
  tag: string;
  title: string;
  description: string;
  pills: string[];
  platformPick: string;
  meters: TrackMeter[];
}

const CHAPTERS: ReelChapter[] = [
  {
    id: "youtube",
    index: "01",
    metric: "4,000+ hrs",
    tag: "Channel Acceleration",
    title: "YouTube Monetization & Watch Time",
    description:
      "Structured delivery for creators pushing toward YouTube Partner eligibility, stronger subscriber trust, and sustained video view velocity.",
    pills: ["Watch Time", "Monetization Help", "Subscribers & Views"],
    platformPick: "YouTube",
    meters: [
      { label: "Watch Time Eligibility", valueLabel: "4,000+ hrs", percent: 96 },
      { label: "Monetization Readiness", valueLabel: "98%", percent: 98 },
      { label: "Zero-Password Security", valueLabel: "100%", percent: 100 },
    ],
  },
  {
    id: "social",
    index: "02",
    metric: "4 Platforms",
    tag: "Short-Form & Paid Media",
    title: "TikTok, Instagram Reels & Facebook Growth",
    description:
      "Build active social proof across TikTok, Instagram, and Facebook Pages paired with Meta Ads guidance that converts attention into inquiries.",
    pills: ["TikTok Reach", "Instagram Reels", "Meta Ads Strategy"],
    platformPick: "Instagram",
    meters: [
      { label: "Short-Form Reach Lift", valueLabel: "+260%", percent: 92 },
      { label: "Cross-Platform Coverage", valueLabel: "4 Channels", percent: 95 },
      { label: "Direct Founder Support", valueLabel: "24/7 Live", percent: 100 },
    ],
  },
  {
    id: "web",
    index: "03",
    metric: "100% Custom",
    tag: "Web Engineering & Career Docs",
    title: "Business Websites, Stores & Executive CVs",
    description:
      "Fast, mobile-first business websites, e-commerce setups, domain & hosting deployment, plus ATS-optimized CVs and Europass resumes.",
    pills: ["Business Websites", "E-Commerce Stores", "ATS & Europass CVs"],
    platformPick: "Website Development",
    meters: [
      { label: "Mobile & Speed Craft", valueLabel: "99/100", percent: 99 },
      { label: "ATS Resume Compatibility", valueLabel: "97%", percent: 97 },
      { label: "End-to-End Handover", valueLabel: "100%", percent: 100 },
    ],
  },
];

const CHAPTER_DURATION_MS = 6500;

interface ShowcaseSectionProps {
  onPickService: (platformName: string, serviceName?: string) => void;
}

export function ShowcaseSection({ onPickService }: ShowcaseSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CHAPTERS.length);
    }, CHAPTER_DURATION_MS);
    return () => clearInterval(timer);
  }, [playing]);

  const active = CHAPTERS[activeIdx];

  return (
    <section className="section theme-dark-alt" id="showcase">
      <div className="container">
        <Reveal className="section-header" direction="left">
          <div className="eyebrow">
            <span className="eyebrow-bar" />
            Campaign Results
          </div>
          <h2 className="section-title">
            How We Engineer{" "}
            <span className="serif-italic">Real Digital Authority.</span>
          </h2>
          <p className="section-desc">
            Explore our three core execution tracks — built for transparent metrics, reliable
            delivery, and direct founder communication.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="showcase-layout">
            {/* Dark Studio Interactive Campaign Metrics Stage */}
            <div className="showcase-stage">
              <div className="showcase-stage-top">
                <span className="mono" style={{ fontSize: "12px", color: "#9e9da6" }}>
                  TRACK {active.index} / 03 &middot; {active.tag.toUpperCase()}
                </span>
                <button
                  type="button"
                  className="reel-ctrl-btn"
                  onClick={() => setPlaying((p) => !p)}
                >
                  {playing ? <Pause size={13} /> : <Play size={13} fill="currentColor" />}
                  {playing ? "Auto-Playing" : "Paused"}
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  className="showcase-split"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="showcase-body">
                    <div className="showcase-metric-big">{active.metric}</div>
                    <h3>{active.title}</h3>
                    <p>{active.description}</p>

                    <div className="showcase-pills">
                      {active.pills.map((pill) => (
                        <span key={pill}>{pill}</span>
                      ))}
                    </div>

                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className="btn btn-accent btn-sm"
                        onClick={() => onPickService(active.platformPick)}
                      >
                        Order This Track
                        <ArrowUpRight size={15} />
                      </button>
                      <a
                        className="btn btn-wa-hover btn-sm"
                        href={buildWhatsAppUrl(formatWhatsAppMessage("rates"))}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <WhatsAppLogo size={15} />
                        Get Rates
                      </a>
                    </div>
                  </div>

                  {/* Animated Marketing Campaign Performance Meters */}
                  <div className="showcase-metrics-panel">
                    <span className="showcase-metrics-panel-title">
                      Execution Benchmarks
                    </span>
                    {active.meters.map((m, idx) => (
                      <div className="metric-meter-row" key={m.label}>
                        <div className="metric-meter-head">
                          <span>{m.label}</span>
                          <span className="mono" style={{ color: "#ff4d1c" }}>
                            {m.valueLabel}
                          </span>
                        </div>
                        <div className="metric-meter-track">
                          <motion.div
                            className="metric-meter-fill"
                            initial={{ width: "0%" }}
                            animate={{ width: `${m.percent}%` }}
                            transition={{
                              duration: 0.7,
                              delay: 0.1 + idx * 0.1,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="reel-progress-track">
                <motion.div
                  key={`${active.id}-${playing}`}
                  className="reel-progress-fill"
                  initial={{ width: "0%" }}
                  animate={{ width: playing ? "100%" : "40%" }}
                  transition={{
                    duration: playing ? CHAPTER_DURATION_MS / 1000 : 0.3,
                    ease: "linear",
                  }}
                />
              </div>
            </div>

            {/* Chapter Switcher */}
            <div className="reel-chapters">
              {CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    className={`chapter-card${isActive ? " active" : ""}`}
                    onClick={() => {
                      setActiveIdx(idx);
                      setPlaying(true);
                    }}
                  >
                    <div className="chapter-head">
                      <span className="chapter-index">TRACK {chap.index}</span>
                      <span
                        className="mono"
                        style={{
                          fontSize: "11px",
                          color: isActive ? "#f5f4f0" : "#71717a",
                        }}
                      >
                        {isActive ? "ACTIVE" : "VIEW"}
                      </span>
                    </div>
                    <h4>{chap.title}</h4>
                    <p>{chap.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
