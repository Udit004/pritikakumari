"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";

interface AiLauncherAnimationProps {
  className?: string;
}

export function AiLauncherAnimation({ className = "" }: AiLauncherAnimationProps) {
  return (
    <DotLottieReact
      src="/animations/ai_section/marcos-launcher-idle.lottie"
      loop
      autoplay
      className={`h-full w-full pointer-events-none drop-shadow-[0_12px_24px_rgba(0,0,0,0.18)] ${className}`}
    />
  );
}
