"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, ShieldCheck, TrendingUp } from "lucide-react";
import {
  FacebookLogo,
  InstagramLogo,
  TikTokLogo,
  YouTubeLogo,
} from "./BrandIcons";

interface ChannelPreset {
  id: string;
  label: string;
  headlineMetric: string;
  delta: string;
  subLabel: string;
  ringValue: number;
  ringLabel: string;
  bars: number[];
  curvePath: string;
  areaPath: string;
  secondaryStat: string;
  secondaryLabel: string;
}

const CHANNEL_PRESETS: ChannelPreset[] = [
  {
    id: "yt",
    label: "YouTube",
    headlineMetric: "4,000 hrs",
    delta: "+184%",
    subLabel: "Watch Time & Monetization",
    ringValue: 96,
    ringLabel: "Monetization Score",
    bars: [28, 42, 38, 56, 68, 84, 100],
    curvePath: "M 10 92 C 55 86, 85 74, 130 66 C 175 58, 215 36, 260 22 C 285 15, 305 12, 320 10",
    areaPath:
      "M 10 92 C 55 86, 85 74, 130 66 C 175 58, 215 36, 260 22 C 285 15, 305 12, 320 10 L 320 108 L 10 108 Z",
    secondaryStat: "12.4K+",
    secondaryLabel: "Avg. Campaign Views",
  },
  {
    id: "tt",
    label: "TikTok",
    headlineMetric: "148.5K",
    delta: "+260%",
    subLabel: "Short-Form Reach Velocity",
    ringValue: 94,
    ringLabel: "Viral Velocity",
    bars: [22, 35, 58, 52, 76, 90, 100],
    curvePath: "M 10 96 C 55 82, 95 52, 140 56 C 185 60, 225 30, 268 18 C 292 12, 308 11, 320 8",
    areaPath:
      "M 10 96 C 55 82, 95 52, 140 56 C 185 60, 225 30, 268 18 C 292 12, 308 11, 320 8 L 320 108 L 10 108 Z",
    secondaryStat: "24/7",
    secondaryLabel: "Creator Support",
  },
  {
    id: "ig",
    label: "Instagram",
    headlineMetric: "86.2K",
    delta: "+142%",
    subLabel: "Reels & Follower Authority",
    ringValue: 98,
    ringLabel: "Retention Rate",
    bars: [34, 40, 54, 62, 72, 88, 96],
    curvePath: "M 10 88 C 60 80, 100 68, 145 58 C 190 48, 230 34, 272 20 C 294 14, 308 12, 320 12",
    areaPath:
      "M 10 88 C 60 80, 100 68, 145 58 C 190 48, 230 34, 272 20 C 294 14, 308 12, 320 12 L 320 108 L 10 108 Z",
    secondaryStat: "5.0 ★",
    secondaryLabel: "Client Rating",
  },
  {
    id: "fb",
    label: "Facebook",
    headlineMetric: "64.9K",
    delta: "+128%",
    subLabel: "Page Growth & Meta Ads",
    ringValue: 92,
    ringLabel: "Ad Efficiency",
    bars: [30, 44, 48, 60, 74, 82, 95],
    curvePath: "M 10 90 C 58 84, 98 72, 142 62 C 188 52, 226 38, 270 24 C 292 18, 308 15, 320 14",
    areaPath:
      "M 10 90 C 58 84, 98 72, 142 62 C 188 52, 226 38, 270 24 C 292 18, 308 15, 320 14 L 320 108 L 10 108 Z",
    secondaryStat: "100%",
    secondaryLabel: "Safe Delivery",
  },
];

const WEEK_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

export function Marketing3DHero() {
  const [activeId, setActiveId] = useState<string>("yt");
  const stageRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  const active = CHANNEL_PRESETS.find((c) => c.id === activeId) || CHANNEL_PRESETS[0];
  const circumference = 2 * Math.PI * 24;
  const ringOffset = circumference - (active.ringValue / 100) * circumference;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={stageRef}
      className="mkt-3d-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        className="mkt-3d-rig"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Main Floating Glass Marketing Analytics Dashboard Card */}
        <div className="mkt-main-card">
          <div className="mkt-card-topbar">
            <div className="mkt-card-title-group">
              <span className="mkt-live-pill">
                <TrendingUp size={13} />
                Live Growth Analytics
              </span>
            </div>
          </div>

          <div className="mkt-channel-bar" role="tablist" aria-label="Preview platform metrics">
            {CHANNEL_PRESETS.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={activeId === c.id}
                className={`mkt-ch-pill${activeId === c.id ? " active" : ""}`}
                onClick={() => setActiveId(c.id)}
              >
                {c.id === "yt" && <YouTubeLogo size={15} />}
                {c.id === "tt" && <TikTokLogo size={15} />}
                {c.id === "ig" && <InstagramLogo size={15} />}
                {c.id === "fb" && <FacebookLogo size={15} />}
                <span>{c.label}</span>
              </button>
            ))}
          </div>

          <div className="mkt-kpi-headline">
            <div>
              <span className="mkt-sub-label">{active.label} &middot; {active.subLabel}</span>
              <motion.div
                key={active.headlineMetric}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="mkt-big-num"
              >
                {active.headlineMetric}
              </motion.div>
            </div>
            <span className="mkt-delta-badge">
              <ArrowUpRight size={14} />
              {active.delta}
            </span>
          </div>

          {/* Animated SVG Growth Spline Area Chart */}
          <div className="mkt-chart-box">
            <svg viewBox="0 0 330 112" className="mkt-svg-chart" aria-hidden="true">
              <defs>
                <linearGradient id="mktAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff4d1c" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#ff4d1c" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Subtle horizontal gridlines */}
              <line x1="8" y1="24" x2="322" y2="24" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />
              <line x1="8" y1="56" x2="322" y2="56" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />
              <line x1="8" y1="88" x2="322" y2="88" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />

              <motion.path
                key={`area-${active.id}`}
                d={active.areaPath}
                fill="url(#mktAreaGrad)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              />
              <motion.path
                key={`line-${active.id}`}
                d={active.curvePath}
                fill="none"
                stroke="#ff4d1c"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.circle
                key={`dot-${active.id}`}
                cx="320"
                cy={active.id === "tt" ? 8 : active.id === "fb" ? 14 : active.id === "ig" ? 12 : 10}
                r="5"
                fill="#ff4d1c"
                stroke="#f5f4f0"
                strokeWidth="2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.55, type: "spring", stiffness: 320 }}
              />
            </svg>

            {/* 7-Day 3D-Styled Ascending Bar Columns */}
            <div className="mkt-bars-grid">
              {active.bars.map((val, idx) => (
                <div className="mkt-bar-col" key={`${active.id}-${idx}`}>
                  <div className="mkt-bar-track">
                    <motion.div
                      className={`mkt-bar-fill${idx === active.bars.length - 1 ? " peak" : ""}`}
                      initial={{ height: 0 }}
                      animate={{ height: `${val}%` }}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </div>
                  <span className="mkt-bar-day">{WEEK_LABELS[idx]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating 3D Satellite Card 1 — Animated Radial Gauge (Top Right, elevated in Z) */}
        <motion.div
          className="mkt-float-card mkt-float-top-right"
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="58" height="58" viewBox="0 0 60 60" aria-hidden="true">
            <circle cx="30" cy="30" r="24" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4.5" />
            <motion.circle
              key={`ring-${active.id}`}
              cx="30"
              cy="30"
              r="24"
              fill="none"
              stroke="#ff4d1c"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: ringOffset }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              transform="rotate(-90 30 30)"
            />
            <text
              x="30"
              y="34"
              textAnchor="middle"
              fill="#f5f4f0"
              fontSize="12"
              fontWeight="700"
              fontFamily="var(--font-mono), monospace"
            >
              {active.ringValue}%
            </text>
          </svg>
          <div>
            <span className="mkt-float-kicker">{active.ringLabel}</span>
            <strong className="mkt-float-val">{active.secondaryStat}</strong>
            <span className="mkt-float-sub">{active.secondaryLabel}</span>
          </div>
        </motion.div>

        {/* Floating 3D Satellite Card 2 — Security Trust Chip (Bottom Left, elevated in Z) */}
        <motion.div
          className="mkt-float-card mkt-float-bottom-left"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        >
          <span className="mkt-shield-icon">
            <ShieldCheck size={17} color="#ff4d1c" />
          </span>
          <div>
            <span className="mkt-float-kicker">Account Privacy</span>
            <strong className="mkt-float-val">Zero Password Required</strong>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
