import { type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type TextSize = "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl";
type TextWeight = "regular" | "medium" | "semibold" | "bold";
type TextColor = "base" | "muted" | "rust" | "olive";
type TextLeading = "tight" | "normal" | "relaxed";
type TextFamily = "serif" | "sans" | "mono";

const familyMap: Record<TextFamily, string> = {
  serif: "font-serif",
  sans: "font-sans",
  mono: "font-mono",
};

const sizeMap: Record<TextSize, string> = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
};

const weightMap: Record<TextWeight, string> = {
  regular: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

const colorMap: Record<TextColor, string> = {
  base: "text-fg-base",
  muted: "text-fg-muted",
  rust: "text-accent-rust",
  olive: "text-accent-olive",
};

const leadingMap: Record<TextLeading, string> = {
  tight: "leading-tight",
  normal: "leading-normal",
  relaxed: "leading-relaxed",
};

interface TextProps {
  as?: ElementType;
  family?: TextFamily;
  size?: TextSize;
  weight?: TextWeight;
  color?: TextColor;
  leading?: TextLeading;
  className?: string;
  children: ReactNode;
}

export function Text({
  as: Tag = "p",
  family = "serif",
  size = "base",
  weight = "regular",
  color = "base",
  leading = "normal",
  className,
  children,
}: TextProps) {
  return (
    <Tag
      className={cn(
        familyMap[family],
        sizeMap[size],
        weightMap[weight],
        colorMap[color],
        leadingMap[leading],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
