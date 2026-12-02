"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LiveShopIllustration } from "./LiveShopIllustration";

const liveMedia: {
  image?: "/images/live-shop/live-preview.webp";
  video?: "/videos/live-shop/live-experience.mp4";
} = {};

function LiveVideo({ source }: { source: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const updatePlayback = () => {
      if (!visible || document.hidden || reducedMotion.matches) {
        video.pause();
        return;
      }
      if (!video.hasAttribute("src")) video.src = source;
      void video.play().catch(() => setPlaying(false));
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      updatePlayback();
    }, { threshold: 0.25 });
    observer.observe(video);
    document.addEventListener("visibilitychange", updatePlayback);
    reducedMotion.addEventListener("change", updatePlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
      reducedMotion.removeEventListener("change", updatePlayback);
      video.pause();
    };
  }, [source]);

  return (
    <video
      ref={ref}
      preload="none"
      muted
      loop
      playsInline
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onError={() => setPlaying(false)}
      className={`pointer-events-none absolute inset-0 size-full object-cover motion-safe:transition-opacity motion-reduce:opacity-0! ${playing ? "opacity-100" : "opacity-0"}`}
    />
  );
}

export function LiveShopMedia() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-t-[1.15rem] bg-[#30231d]">
      <div role="img" aria-label="Apresentadora demonstra uma peça de roupa em uma loja de moda" className="absolute inset-0">
        <LiveShopIllustration />
        {liveMedia.image && !imageFailed && (
          <Image src={liveMedia.image} alt="" fill sizes="(min-width: 1024px) 195px, 220px" className="object-cover" onError={() => setImageFailed(true)} />
        )}
        {liveMedia.video && <LiveVideo source={liveMedia.video} />}
      </div>
      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-[#171210]/95 px-2 py-1 text-[0.625rem] font-semibold tracking-[0.13em] text-accent uppercase">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" /> Ao vivo
      </span>
    </div>
  );
}
