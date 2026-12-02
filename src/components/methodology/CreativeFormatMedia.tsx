"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CreativeFormatIllustration } from "./CreativeFormatIllustration";
import type { CreativeFormat } from "./creativeFormats";

function SelectedVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    function sync() {
      if (!video) return;
      if (visible && !document.hidden && !reduced.matches) {
        void video.play().catch(() => setPlaying(false));
      } else {
        video.pause();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.4;
      sync();
    }, { threshold: 0.4 });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      video.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onError={() => setPlaying(false)}
      className={`pointer-events-none absolute inset-0 size-full object-cover motion-safe:transition-opacity motion-reduce:opacity-0! ${playing ? "opacity-100" : "opacity-0"}`}
    />
  );
}

export function CreativeFormatMedia({ format, selected }: { format: CreativeFormat; selected: boolean }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <span className="relative block aspect-[9/16] overflow-hidden bg-[#221c19]">
      <CreativeFormatIllustration format={format.id} />
      {format.image && !imageFailed && (
        <Image
          src={format.image.src}
          alt={format.image.alt}
          fill
          sizes="(min-width: 1440px) 190px, (min-width: 1024px) 16vw, (min-width: 768px) 25vw, 50vw"
          className="object-cover"
          onError={() => setImageFailed(true)}
        />
      )}
      {selected && format.video && <SelectedVideo src={format.video} />}
    </span>
  );
}
