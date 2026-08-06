interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "purple" | "success" | "default";
  className?: string;
}

const variantStyles: Record<string, string> = {
  gold: "bg-[var(--color-gold-glow)] border border-[var(--color-gold)] text-[var(--color-gold-light)]",
  purple: "bg-[var(--color-purple-glow)] border border-[var(--color-purple)] text-[var(--color-purple-light)]",
  success: "bg-green-900/30 border border-green-500/40 text-green-400",
  default: "bg-[var(--color-surface)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)]",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
