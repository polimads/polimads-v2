"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ConsultingIllustration } from "./ConsultingIllustration";
import { consultingMedia, type MediaSlot, type PillarId } from "./consultingContent";

function ConsultingVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let revision = 0;

    const syncPlayback = () => {
      const request = ++revision;
      if (!visible || document.hidden || reducedMotion.matches) {
        video.pause();
        if (reducedMotion.matches) setShowVideo(false);
        return;
      }

      void video.play().then(() => {
        if (request === revision) setShowVideo(true);
      }).catch(() => {
        if (request === revision) setShowVideo(false);
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      syncPlayback();
    }, { threshold: 0.25 });

    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);
    reducedMotion.addEventListener("change", syncPlayback);
    return () => {
      revision++;
      video.pause();
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      reducedMotion.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onError={() => setShowVideo(false)}
      className={`pointer-events-none absolute inset-0 size-full object-cover motion-safe:transition-opacity ${showVideo ? "opacity-100" : "opacity-0"}`}
    />
  );
}

export function ConsultingMedia({ pillar, slot }: { pillar: PillarId; slot: MediaSlot }) {
  const asset = consultingMedia[pillar]?.[slot];
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative aspect-[3/4] overflow-hidden border border-line bg-[#181818]">
      <ConsultingIllustration pillar={pillar} slot={slot} />
      {asset && !imageFailed && (
        <Image src={asset.image} alt={asset.alt} fill sizes="(min-width: 1024px) 24vw, 48vw" className="object-cover" onError={() => setImageFailed(true)} />
      )}
      {asset?.video && <ConsultingVideo src={asset.video} poster={asset.image} />}
    </div>
  );
}
