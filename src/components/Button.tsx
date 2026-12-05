import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
}

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  target,
  rel,
}: ButtonProps) {
  const sizeClasses = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-[15px]",
  };

  const variantClasses = {
    primary:
      "bg-text-primary text-bg-primary hover:bg-text-secondary border border-text-primary",
    secondary:
      "bg-bg-primary text-text-primary hover:bg-bg-secondary border border-border-default hover:border-border-strong",
    ghost:
      "bg-transparent text-text-primary hover:bg-bg-tertiary border border-transparent",
  };

  const base =
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] font-medium transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2";

  const classes = `${base} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} target={target} rel={rel}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
