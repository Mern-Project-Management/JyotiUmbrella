"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimatedTextTitleProps {
  text: string;
  textColor?: string;
  className?: string;
  delay?: number;
  as?: "span" | "div" | "h2" | "h3";
}

export default function AnimatedTextTitle({
  text,
  textColor,
  className = "",
  delay = 0,
  as: Component = "span",
}: AnimatedTextTitleProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const chars = containerRef.current.querySelectorAll(".anim-char");
    if (!chars.length) return;

    const ctx = gsap.context(() => {
      const runAnimation = () => {
        gsap.fromTo(
          chars,
          {
            opacity: 0,
            x: 20,
            y: -20,
          },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.55,
            ease: "back.out(1.4)",
            stagger: 0.028,
            delay: delay,
            overwrite: "auto",
          }
        );
      };

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 88%",
        onEnter: runAnimation,
        onEnterBack: runAnimation,
      });
    }, containerRef);

    return () => ctx.revert();
  }, [delay, text]);

  // Split by words to prevent awkward line breaks on mobile while animating each character
  const words = text.split(" ");

  return (
    <Component
      ref={containerRef as any}
      className={`normal-case ${className}`}
      style={{
        whiteSpace: "normal",
        lineHeight: "1.3",
        listStyle: "none",
      }}
    >
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap">
          {Array.from(word).map((char, cIdx) => (
            <span
              key={cIdx}
              className="anim-char inline-block"
              style={{
                color: textColor || "inherit",
                opacity: 0,
                transform: "translate(20px, -20px)",
              }}
            >
              {char}
            </span>
          ))}
          {wIdx < words.length - 1 && (
            <span
              className="anim-char inline-block"
              style={{
                opacity: 0,
                transform: "translate(20px, -20px)",
              }}
            >
              &nbsp;
            </span>
          )}
        </span>
      ))}
    </Component>
  );
}
