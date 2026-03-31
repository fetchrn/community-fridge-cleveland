import { twMerge } from "tailwind-merge";
import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  bg?: string;
  id?: string;
  fullWidth?: boolean;
};

export default function Section({
  children,
  className,
  bg,
  id,
  fullWidth = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={twMerge("py-16 md:py-24", bg, className)}
    >
      <div
        className={twMerge(
          "mx-auto px-5 sm:px-8",
          fullWidth ? "max-w-full" : "max-w-6xl"
        )}
      >
        {children}
      </div>
    </section>
  );
}
