"use client";

import React, { useEffect, useRef } from "react";

interface HeroRainAndFogProps {
  isDark?: boolean;
}

export default function HeroRainAndFog({ isDark = false }: HeroRainAndFogProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener("resize", handleResize);

    // Slow, cinematic rain droplet particles
    const dropCount = Math.min(85, Math.floor(width / 20));
    const drops = Array.from({ length: dropCount }, () => ({
      x: Math.random() * (width + 100) - 50,
      y: Math.random() * height,
      length: Math.random() * 16 + 12, // 12px to 28px long
      speed: Math.random() * 2.2 + 2.4, // Slow, gentle fall (2.4 - 4.6 px/frame)
      slant: Math.random() * 0.7 + 0.6, // Slight gentle angle to right
      opacity: Math.random() * 0.35 + 0.15,
      width: Math.random() * 0.6 + 0.8, // 0.8px - 1.4px thin
    }));

    // Micro splash ripples on bottom ground
    interface Ripple {
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
      alpha: number;
    }
    const ripples: Ripple[] = [];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Rain droplet color based on theme
      const strokeColor = isDark
        ? "rgba(215, 230, 255,"
        : "rgba(120, 140, 175,";

      // 1. Draw slow falling rain
      for (let i = 0; i < drops.length; i++) {
        const drop = drops[i];

        ctx.beginPath();
        ctx.strokeStyle = `${strokeColor} ${drop.opacity})`;
        ctx.lineWidth = drop.width;
        ctx.lineCap = "round";

        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + drop.slant * 4, drop.y + drop.length);
        ctx.stroke();

        drop.y += drop.speed;
        drop.x += drop.slant;

        // When drop reaches ground
        if (drop.y > height - 10) {
          // Occasionally spawn a gentle micro-ripple
          if (Math.random() < 0.25 && ripples.length < 20) {
            ripples.push({
              x: drop.x,
              y: height - Math.random() * 8,
              radius: 0.5,
              maxRadius: Math.random() * 6 + 4,
              alpha: drop.opacity * 0.6,
            });
          }

          // Reset droplet to top with slight randomization
          drop.y = -drop.length - Math.random() * 30;
          drop.x = Math.random() * (width + 100) - 50;
        }
      }

      // 2. Draw micro ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        ctx.beginPath();
        ctx.strokeStyle = `${strokeColor} ${ripple.alpha})`;
        ctx.lineWidth = 0.8;
        ctx.ellipse(ripple.x, ripple.y, ripple.radius * 2, ripple.radius * 0.7, 0, 0, Math.PI * 2);
        ctx.stroke();

        ripple.radius += 0.35;
        ripple.alpha *= 0.92;

        if (ripple.alpha < 0.02 || ripple.radius >= ripple.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDark]);

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden z-[5] select-none"
      aria-hidden="true"
    >
      {/* 
        Fog Atmosphere:
        Center area is kept 100% clear and fog-free for crisp 3D umbrella visibility.
        Fog is confined exclusively to the bottom-left and bottom-right corners.
      */}

      {/* 
        Layer 3: Bottom-Left Corner Light Black Fog (Reduced to 40% intensity, rising bottom-to-top)
      */}
      <div
        className="absolute left-0 bottom-0 w-[45vw] sm:w-[38vw] max-w-[560px] h-[54vh] max-h-[540px] pointer-events-none select-none transition-opacity duration-700 z-[2]"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 95% 85% at 0% 100%, rgba(0, 0, 0, 0.55) 0%, rgba(5, 8, 14, 0.35) 35%, rgba(12, 16, 25, 0.15) 65%, transparent 100%), linear-gradient(to top right, rgba(0, 0, 0, 0.45) 0%, rgba(5, 8, 14, 0.20) 45%, transparent 80%)"
            : "radial-gradient(ellipse 95% 85% at 0% 100%, rgba(0, 0, 0, 0.40) 0%, rgba(8, 12, 18, 0.26) 35%, rgba(18, 24, 34, 0.12) 65%, transparent 100%), linear-gradient(to top right, rgba(0, 0, 0, 0.30) 0%, rgba(10, 15, 22, 0.16) 45%, transparent 80%)",
          filter: "blur(28px)",
        }}
      />

      {/* 
        Layer 4: Bottom-Right Corner Light Black Fog (Reduced to 40% intensity, rising bottom-to-top)
      */}
      <div
        className="absolute right-0 bottom-0 w-[48vw] sm:w-[42vw] max-w-[620px] h-[56vh] max-h-[560px] pointer-events-none select-none transition-opacity duration-700 z-[2]"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 95% 85% at 100% 100%, rgba(0, 0, 0, 0.58) 0%, rgba(5, 8, 14, 0.38) 35%, rgba(12, 16, 25, 0.18) 65%, transparent 100%), linear-gradient(to top left, rgba(0, 0, 0, 0.48) 0%, rgba(5, 8, 14, 0.22) 45%, transparent 80%)"
            : "radial-gradient(ellipse 95% 85% at 100% 100%, rgba(0, 0, 0, 0.42) 0%, rgba(8, 12, 18, 0.28) 35%, rgba(18, 24, 34, 0.14) 65%, transparent 100%), linear-gradient(to top left, rgba(0, 0, 0, 0.32) 0%, rgba(10, 15, 22, 0.18) 45%, transparent 80%)",
          filter: "blur(30px)",
        }}
      />

      {/* 
        Layer 3: Slow Rain Droplets Canvas
        Gentle cinematic slow precipitation strictly contained within hero
      */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}
