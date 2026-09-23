import React from "react";

interface MainTitleProps {
  children?: React.ReactNode;
  text?: string;
  as?: "h1" | "h2" | "h3" | "div";
  className?: string;
  lightText?: string;
  boldText?: string;
}

export default function MainTitle({
  children,
  text,
  as: Component = "h2",
  className = "",
  lightText,
  boldText,
}: MainTitleProps) {
  if (children) {
    return <Component className={`main-title ${className}`}>{children}</Component>;
  }

  if (lightText !== undefined || boldText !== undefined) {
    return (
      <Component className={`main-title ${className}`}>
        {lightText && <span className="font-light">{lightText} </span>}
        {boldText && <strong className="font-extrabold">{boldText}</strong>}
      </Component>
    );
  }

  if (text) {
    const trimmed = text.trim();
    const lastSpace = trimmed.lastIndexOf(" ");
    if (lastSpace === -1) {
      return (
        <Component className={`main-title ${className}`}>
          <strong className="font-extrabold">{trimmed}</strong>
        </Component>
      );
    }
    const light = trimmed.slice(0, lastSpace);
    const bold = trimmed.slice(lastSpace + 1);

    return (
      <Component className={`main-title ${className}`}>
        <span className="font-light">{light} </span>
        <strong className="font-extrabold">{bold}</strong>
      </Component>
    );
  }

  return null;
}
