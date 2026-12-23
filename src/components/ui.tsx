import type { CSSProperties, ElementType, ReactNode } from "react";

/**
 * Fades and rises into view once (see the reveal script in layout.tsx).
 * Content is fully visible if scripts are slow, blocked or reduced motion is on.
 */
export function Reveal({
  as: Tag = "div",
  delay = 0,
  className,
  style,
  children,
  id,
}: {
  as?: ElementType;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  id?: string;
}) {
  return (
    <Tag
      id={id}
      data-reveal=""
      suppressHydrationWarning
      className={className}
      style={{ ...style, ["--reveal-delay" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

export function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <span className="prayer-flags" aria-hidden="true" />
      <span
        className={`text-[0.8125rem] font-semibold uppercase tracking-[0.2em] ${
          tone === "light" ? "text-gold-300" : "text-green-600"
        }`}
      >
        {children}
      </span>
    </span>
  );
}

export function Weave({ className = "" }: { className?: string }) {
  return <div className={`weave ${className}`} aria-hidden="true" />;
}
