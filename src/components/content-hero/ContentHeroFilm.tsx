"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

type ContentHeroFilmProps = {
  image?: string;
  video?: string;
  description: string;
  children: ReactNode;
};

export function ContentHeroFilm({ image, video, description, children }: ContentHeroFilmProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = ref.current;
    if (!player || !video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let revision = 0;

    const sync = () => {
      const request = ++revision;
      if (!visible || document.hidden || reducedMotion.matches) {
        player.pause();
        setPlaying(false);
        return;
      }

      if (!player.hasAttribute("src")) player.src = video;
      void player.play().then(() => {
        if (request === revision) setPlaying(true);
      }).catch(() => {
        if (request === revision) setPlaying(false);
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      sync();
    }, { threshold: 0.25 });
    observer.observe(player);
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      revision++;
      observer.disconnect();
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      player.pause();
    };
  }, [video]);

  return (
    <div role="img" aria-label={description} className="relative aspect-[4/5] overflow-hidden bg-[#191919]">
      {children}
      {image && !imageFailed && (
        <Image src={image} alt="" fill sizes="(min-width: 1200px) 150px, (min-width: 768px) 14vw, 31vw" className="object-cover" onError={() => setImageFailed(true)} />
      )}
      {video && (
        <video
          ref={ref}
          aria-hidden="true"
          preload="none"
          muted
          loop
          playsInline
          onError={() => setPlaying(false)}
          className={`absolute inset-0 size-full object-cover motion-safe:transition-opacity motion-reduce:opacity-0! ${playing ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
