import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "outline" | "ghost" | "purple";
  size?: "sm" | "md" | "lg";
  href?: string;
  children: React.ReactNode;
}

const variantStyles: Record<string, string> = {
  gold: "bg-gradient-to-r from-[var(--color-gold-dark)] via-[var(--color-gold)] to-[var(--color-gold-dark)] text-[var(--color-bg)] font-semibold hover:brightness-110 shadow-gold",
  outline:
    "border border-[var(--color-border)] text-[var(--color-gold)] hover:bg-[var(--color-gold-glow)] hover:border-[var(--color-gold)]",
  ghost:
    "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)]",
  purple:
    "bg-gradient-to-r from-[var(--color-purple-dark)] to-[var(--color-purple)] text-white hover:brightness-110 shadow-purple",
};

const sizeStyles: Record<string, string> = {
  sm: "px-4 py-2 text-sm rounded-[var(--radius-sm)]",
  md: "px-6 py-3 text-base rounded-[var(--radius-md)]",
  lg: "px-8 py-4 text-lg rounded-[var(--radius-md)]",
};

export default function Button({
  variant = "gold",
  size = "md",
  href,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 font-medium transition-all duration-[var(--transition-base)] cursor-pointer select-none ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
