"use client";

import React, { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";

interface Spring3DCardProps {
  children: React.ReactNode;
  className?: string;
  stageClassName?: string;
  maxTilt?: number;
  glare?: boolean;
}

export function Spring3DCard({
  children,
  className = "",
  stageClassName = "",
  maxTilt = 9,
  glare = true,
}: Spring3DCardProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 130, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 130, damping: 18 });
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 180, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const glareBg = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(255, 77, 28, 0.16), rgba(255, 255, 255, 0.06) 45%, transparent 72%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    glareOpacity.set(0);
  };

  return (
    <div
      ref={stageRef}
      className={`spring-3d-stage ${stageClassName}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        className={`spring-3d-card ${className}`}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        {glare && (
          <motion.div
            className="spring-3d-glare"
            style={{
              background: glareBg,
              opacity: smoothGlareOpacity,
            }}
            aria-hidden="true"
          />
        )}
        {children}
      </motion.div>
    </div>
  );
}
