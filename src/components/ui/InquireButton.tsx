"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Send,
  PhoneCall,
  Mail,
  Download,
  ExternalLink,
  ArrowRight,
  Sparkles,
  MessageCircle,
} from "lucide-react";

type IconName =
  | "ArrowUpRight"
  | "Send"
  | "PhoneCall"
  | "Mail"
  | "Download"
  | "ExternalLink"
  | "ArrowRight"
  | "Sparkles"
  | "MessageCircle";

const ICON_MAP: Record<IconName, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  ArrowUpRight,
  Send,
  PhoneCall,
  Mail,
  Download,
  ExternalLink,
  ArrowRight,
  Sparkles,
  MessageCircle,
};

export interface InquireButtonProps {
  href?: string;
  text?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  size?: "sm" | "md" | "lg";
  variant?: "pink" | "dark" | "gradient" | "white" | "outline";
  /** Pass a string name (safe across server→client boundary) or a component (client-only usage). */
  icon?: IconName | React.ComponentType<{ className?: string; strokeWidth?: number; [key: string]: unknown }>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  target?: string;
  rel?: string;
  title?: string;
  "aria-label"?: string;
}

export default function InquireButton({
  href,
  text,
  children,
  className = "",
  onClick,
  size = "md",
  variant = "pink",
  icon: iconProp = "ArrowUpRight",
  type = "button",
  disabled = false,
  target,
  rel,
  title,
  "aria-label": ariaLabel,
}: InquireButtonProps) {
  // Resolve string name → component; allow component type passed directly (client-only callers)
  const Icon: React.ComponentType<{ className?: string; strokeWidth?: number }> =
    typeof iconProp === "string"
      ? (ICON_MAP[iconProp as IconName] ?? ArrowUpRight)
      : iconProp;
  const content = text || children || "Inquire Now";

  // Size classes
  const sizeClasses = {
    sm: "pl-5 pr-2 py-1 text-[11px] gap-2",
    md: "pl-7 pr-3 py-1.5 text-[13px] sm:text-[14px] gap-2.5",
    lg: "pl-10 pr-4 py-2.5 text-sm sm:text-base gap-3.5",
  }[size];

  const iconSizes = {
    sm: "w-5 h-5 rounded-[6px]",
    md: "w-6 h-6 sm:w-7 sm:h-7 rounded-[10px]",
    lg: "w-9 h-9 rounded-xl",
  }[size];

  const arrowSizes = {
    sm: "w-3 h-3",
    md: "w-3.5 h-3.5",
    lg: "w-4.5 h-4.5",
  }[size];

  // Theme variant styling
  const variantClasses = {
    pink: "bg-gradient-to-r from-[#ed2690] to-zinc-900 hover:from-[#db187e] hover:to-black text-white shadow-md shadow-[#ed2690]/25 hover:shadow-lg hover:shadow-[#ed2690]/40 border border-[#ed2690]/60",
    gradient:
      "bg-gradient-to-r from-[#ed2690] via-[#e11d48] to-[#db187e] text-white shadow-md shadow-[#ed2690]/30 hover:shadow-lg hover:shadow-[#ed2690]/50 border border-[#ed2690]/40",
    dark: "bg-zinc-950 hover:bg-[#ed2690] text-white shadow-md shadow-black/20 hover:shadow-lg hover:shadow-[#ed2690]/30 border border-zinc-800 hover:border-[#ed2690]",
    white:
      "bg-gradient-to-r from-zinc-950 via-zinc-800 to-zinc-400 hover:from-black hover:to-zinc-500 text-white shadow-md shadow-black/20 border border-zinc-700 hover:border-zinc-500",
    outline:
      "bg-transparent hover:bg-white/10 text-white border border-white/20 hover:border-white/40",
  }[variant];

  const iconBgClasses = {
    pink: "bg-white/20 group-hover:bg-white/30 text-white",
    gradient: "bg-white/20 group-hover:bg-white/30 text-white",
    dark: "bg-white/10 group-hover:bg-white/25 text-white",
    white: "bg-[#ed2690]/15 group-hover:bg-[#ed2690]/25 text-[#ed2690]",
    outline: "bg-white/15 group-hover:bg-white/25 text-white",
  }[variant];

  const baseClasses = `group relative inline-flex items-center justify-between font-semibold tracking-wide rounded-full transition-all duration-300 active:scale-95 cursor-pointer select-none ${sizeClasses} ${variantClasses} ${
    disabled ? "opacity-60 cursor-not-allowed pointer-events-none" : ""
  } ${className}`;

  const innerMarkup = (
    <>
      <span className="font-semibold tracking-tight whitespace-nowrap pl-0.5">{content}</span>
      <span
        className={`flex items-center justify-center backdrop-blur-xs transition-all duration-300 flex-shrink-0 ${iconBgClasses} ${iconSizes}`}
      >
        <Icon
          className={`transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${arrowSizes}`}
          strokeWidth={2.4}
        />
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick as any}
        className={baseClasses}
        target={target}
        rel={rel}
        title={title}
        aria-label={ariaLabel || (typeof content === "string" ? content : undefined)}
      >
        {innerMarkup}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      title={title}
      aria-label={ariaLabel || (typeof content === "string" ? content : undefined)}
    >
      {innerMarkup}
    </button>
  );
}

export { InquireButton as AppButton };
