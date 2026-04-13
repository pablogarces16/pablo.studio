import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

const variantMap = {
  primary: "bg-fg-base text-bg-base hover:opacity-85",
  secondary:
    "bg-transparent text-fg-base border border-border hover:bg-bg-faint",
  ghost: "bg-transparent text-fg-base hover:text-accent-rust",
} as const;

const sizeMap = {
  sm: "text-sm px-md py-xs",
  md: "text-base px-lg py-sm",
} as const;

interface ButtonProps {
  variant?: keyof typeof variantMap;
  size?: keyof typeof sizeMap;
  href?: string;
  target?: string;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  target,
  onClick,
  className,
  children,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-sans font-medium rounded-lg transition-all cursor-pointer",
    variantMap[variant],
    sizeMap[size],
    className,
  );

  if (href) {
    return (
      <a href={href} target={target} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
