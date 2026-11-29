"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const BRAND_WORDS = ["AHSAN", "GROWTH", "AGENCY"];

export function StudioPreloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setProgress(100);
      const t = setTimeout(() => setVisible(false), 260);
      return () => clearTimeout(t);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const duration = 1250;
    const start = performance.now();
    let rafId = 0;
    let dismissTimer: ReturnType<typeof setTimeout> | null = null;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3.2);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        dismissTimer = setTimeout(() => {
          document.body.style.overflow = prevOverflow;
          setVisible(false);
        }, 260);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (dismissTimer) clearTimeout(dismissTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="studio-preloader"
          initial={{ opacity: 1 }}
          exit={{
            transition: { duration: 0.85 },
          }}
          aria-hidden="true"
        >
          {/* Cinematic Split Curtain Panels */}
          <motion.div
            className="preloader-curtain preloader-curtain-top"
            initial={{ y: "0%" }}
            exit={{
              y: "-102%",
              transition: { duration: 0.78, delay: 0.14, ease: [0.76, 0, 0.24, 1] },
            }}
          />
          <motion.div
            className="preloader-curtain preloader-curtain-bottom"
            initial={{ y: "0%" }}
            exit={{
              y: "102%",
              transition: { duration: 0.78, delay: 0.14, ease: [0.76, 0, 0.24, 1] },
            }}
          />

          {/* Breathing Atmospheric Aura + Subtle Architectural Pulse Ring */}
          <motion.div
            className="preloader-aura"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0, scale: 1.3, transition: { duration: 0.35 } }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className="preloader-pulse-ring"
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: [0, 0.45, 0], scale: [0.75, 1.38, 1.55] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.35, ease: "easeOut" }}
          />

          {/* Centered Brand Lockup */}
          <motion.div
            className="preloader-center"
            exit={{
              opacity: 0,
              scale: 0.94,
              y: -14,
              transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
            }}
          >
            {/* Official AGA Logo with Pixel-Masked Specular Glare (Zero Box/Border) */}
            <motion.div
              className="preloader-logo-stage"
              initial={{ opacity: 0, scale: 0.84, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src="/images/logo.png"
                alt="Ahsan Growth Agency"
                className="preloader-logo-img"
              />
              {/* Mask clips the light glare strictly to the AGA letter pixels */}
              <div className="preloader-logo-glare-mask" aria-hidden="true">
                <motion.span
                  className="preloader-logo-glare-beam"
                  initial={{ x: "-140%" }}
                  animate={{ x: "220%" }}
                  transition={{ duration: 1.05, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </motion.div>

            {/* Bold Centered Staggered Brand Wordmark */}
            <div className="preloader-wordmark-row">
              {BRAND_WORDS.map((word, idx) => (
                <span className="preloader-word-mask" key={word}>
                  <motion.span
                    className={`preloader-word${idx === 2 ? " accent" : ""}`}
                    initial={{ y: "115%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.58,
                      delay: 0.16 + idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </div>

            {/* Centered Luminous Tagline */}
            <motion.p
              className="preloader-subtitle mono"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            >
              DIGITAL GROWTH AGENCY &middot; LAHORE
            </motion.p>

            {/* Centered Progress Hairline + Live Percentage */}
            <motion.div
              className="preloader-meter-wrap"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
            >
              <div className="preloader-track">
                <div
                  className="preloader-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="preloader-pct mono">
                {String(progress).padStart(2, "0")}
                <span>%</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
