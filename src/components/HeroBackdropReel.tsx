"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionValue } from "framer-motion";

interface HeroScene {
  src: string;
  alt: string;
  initialScale: number;
  targetScale: number;
  initialX: string;
  targetX: string;
}

const HERO_SCENES: HeroScene[] = [
  {
    src: "/images/hero-agency-1.jpg",
    alt: "Creative digital marketing strategists working in a modern studio",
    initialScale: 1.04,
    targetScale: 1.15,
    initialX: "0%",
    targetX: "-2.8%",
  },
  {
    src: "/images/hero-agency-2.jpg",
    alt: "Digital marketing team reviewing campaign analytics in a modern dark boardroom",
    initialScale: 1.14,
    targetScale: 1.03,
    initialX: "-2.4%",
    targetX: "2%",
  },
  {
    src: "/images/hero-agency-3.jpg",
    alt: "Creative director workspace at night with warm ambient lighting",
    initialScale: 1.04,
    targetScale: 1.15,
    initialX: "2%",
    targetX: "-2%",
  },
];

const SCENE_DURATION_MS = 5500;

interface HeroBackdropReelProps {
  parallaxY: MotionValue<number>;
}

export function HeroBackdropReel({ parallaxY }: HeroBackdropReelProps) {
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SCENES[sceneIdx];

  return (
    <motion.div
      className="hero-reel-backdrop"
      style={{ y: parallaxY }}
      aria-hidden="true"
    >
      <AnimatePresence mode="sync">
        <motion.img
          key={current.src}
          src={current.src}
          alt={current.alt}
          className="hero-reel-img"
          initial={{
            opacity: 0,
            scale: current.initialScale,
            x: current.initialX,
          }}
          animate={{
            opacity: 0.9,
            scale: current.targetScale,
            x: current.targetX,
          }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.1, ease: "easeInOut" },
            scale: { duration: SCENE_DURATION_MS / 1000 + 1.2, ease: "linear" },
            x: { duration: SCENE_DURATION_MS / 1000 + 1.2, ease: "linear" },
          }}
        />
      </AnimatePresence>

      <div className="hero-reel-scrim" />
    </motion.div>
  );
}
