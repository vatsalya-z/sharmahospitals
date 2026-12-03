import type { ReactNode } from "react";
import { Reveal } from "@/components/common/Reveal";

interface MotionWrapperProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "left" | "right" | "up" | "zoom";
}

export function MotionWrapper({
  children,
  className,
  delay = 0,
  direction = "up",
}: MotionWrapperProps) {
  const delayMs = delay > 10 ? delay : Math.round(delay * 1000);

  return (
    <Reveal direction={direction} delay={delayMs} className={className}>
      {children}
    </Reveal>
  );
}
