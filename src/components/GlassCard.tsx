"use client";

import React, { useRef } from "react";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "dark" | "light";
  tilt?: boolean;
}

/**
 * Authentic frosted-glass architectural card with subtle 3D pointer tilt
 * and specular edge sheen. Works on both dark carbon and light alabaster sections.
 */
export function GlassCard({
  children,
  className = "",
  variant = "dark",
  tilt = false,
  style,
  ...rest
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);

    if (tilt) {
      const rx = ((y / rect.height) - 0.5) * -6;
      const ry = ((x / rect.width) - 0.5) * 6;
      el.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    }
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el || !tilt) return;
    el.style.transform = "";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-card glass-${variant} ${className}`.trim()}
      style={style}
      {...rest}
    >
      {children}
    </div>
  );
}
