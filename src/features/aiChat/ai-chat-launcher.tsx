"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { useSound } from "@/components/SoundProvider";

const AiChatSection = dynamic(
  () => import("./ai-chat-section").then((mod) => mod.AiChatSection),
  { ssr: false, loading: () => null }
);

export function AiChatLauncher() {
  const [loaded, setLoaded] = useState(false);
  const [openOnMount, setOpenOnMount] = useState(false);
  const { play } = useSound();

  const preload = useCallback(() => {
    void import("./ai-chat-section");
  }, []);

  useEffect(() => {
    if (loaded) {
      return;
    }

    let idleId: number | undefined;
    let timeoutId: number | undefined;

    const scheduleIdleLoad = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(() => setLoaded(true), { timeout: 2000 });
      } else {
        timeoutId = window.setTimeout(() => setLoaded(true), 200);
      }
    };

    if (document.readyState === "complete") {
      scheduleIdleLoad();
    } else {
      window.addEventListener("load", scheduleIdleLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", scheduleIdleLoad);
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [loaded]);

  if (loaded) {
    return <AiChatSection initialOpen={openOnMount} />;
  }

  return (
    <button
      type="button"
      onPointerEnter={preload}
      onFocus={preload}
      onClick={() => {
        play("click");
        setOpenOnMount(true);
        setLoaded(true);
      }}
      aria-label="Open AI chat"
      className="fixed bottom-4 right-4 z-50 flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border border-emerald-300/80 bg-slate-950 text-emerald-400 shadow-[0_14px_34px_rgba(15,23,42,0.28)] transition hover:scale-105 hover:border-emerald-400 sm:bottom-5 sm:right-5 sm:h-18 sm:w-18"
    >
      <span className="absolute inset-0 rounded-full bg-emerald-500/15 animate-ping motion-reduce:animate-none" aria-hidden="true" />
      <Sparkles className="relative h-7 w-7" aria-hidden="true" />
    </button>
  );
}
