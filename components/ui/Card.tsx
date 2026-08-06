interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = false,
  glow = false,
}: CardProps) {
  return (
    <div
      className={`glass-card p-6 transition-all duration-[var(--transition-base)] ${
        hover ? "hover:border-[var(--color-gold)] hover:-translate-y-1" : ""
      } ${glow ? "glow-gold" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
