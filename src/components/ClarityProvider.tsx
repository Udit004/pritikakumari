"use client";

import { useEffect } from "react";
import { initializeClarity } from "@/lib/Clarity";

export default function ClarityProvider() {
  useEffect(() => {
    let loaded = false;
    const trigger = () => {
      if (loaded) return;
      loaded = true;
      initializeClarity();
    };

    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    for (const ev of events) {
      window.addEventListener(ev, trigger, { once: true, passive: true });
    }
    const timer = setTimeout(trigger, 9000);

    return () => {
      clearTimeout(timer);
      for (const ev of events) {
        window.removeEventListener(ev, trigger);
      }
    };
  }, []);

  return null;
}
