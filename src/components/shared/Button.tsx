import Link from "next/link";
import { twMerge } from "tailwind-merge";
import type { ComponentPropsWithoutRef, ElementType } from "react";

const variants = {
  primary:
    "bg-green-primary text-white hover:bg-green-dark active:bg-green-dark",
  secondary: "bg-amber text-white hover:brightness-110 active:brightness-95",
  outline:
    "bg-transparent border-2 border-green-primary text-green-primary hover:bg-green-primary hover:text-white",
  ghost:
    "bg-transparent text-text-dark hover:bg-black/5 active:bg-black/10",
} as const;

const sizes = {
  sm: "px-4 py-1.5 text-sm",
  md: "px-6 py-2.5 text-base",
  lg: "px-8 py-3 text-lg",
} as const;

type Variant = keyof typeof variants;
type Size = keyof typeof sizes;

type ButtonBaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsButton = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof ButtonBaseProps> & {
    as?: "button";
    href?: never;
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof ButtonBaseProps> & {
    as?: "link";
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const classes = twMerge(
    "inline-flex items-center justify-center rounded-[100px] font-semibold transition-all duration-200 cursor-pointer select-none whitespace-nowrap",
    variants[variant],
    sizes[size],
    className
  );

  if ("href" in props && props.href) {
    const { as: _as, ...linkProps } = props as ButtonAsLink;
    return <Link className={classes} {...linkProps} />;
  }

  const { as: _as, ...buttonProps } = props as ButtonAsButton;
  return <button className={classes} {...buttonProps} />;
}
