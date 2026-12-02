"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

let processFrame = 0;

export function processInstagramEmbeds() {
  if (processFrame) return;
  processFrame = requestAnimationFrame(() => {
    processFrame = 0;
    window.instgrm?.Embeds.process();
  });
}

const minimumEmbedWidth = 326;

export function InstagramEmbed({ name, post, requestScript, scriptFailed, onMeasure }: {
  name: string;
  post: string;
  requestScript: () => void;
  scriptFailed: boolean;
  onMeasure: (ratio: number) => void;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const [requested, setRequested] = useState(false);
  const [status, setStatus] = useState<"waiting" | "ready" | "failed">("waiting");

  useEffect(() => {
    const area = viewport.current;
    const host = mount.current;
    if (!area || !host) return;
    const fit = () => {
      if (!area.clientWidth) return;
      const scale = Math.min(1, area.clientWidth / minimumEmbedWidth);
      host.style.setProperty("zoom", String(scale));
      host.style.setProperty("width", `${area.clientWidth / scale}px`);
    };
    const size = new ResizeObserver(fit);
    size.observe(area);

    const nearby = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      fit();
      setRequested(true);
      requestScript();
      nearby.disconnect();
    }, { rootMargin: "240px 0px" });
    nearby.observe(area);

    return () => {
      size.disconnect();
      nearby.disconnect();
    };
  }, [requestScript]);

  useEffect(() => {
    const host = mount.current;
    if (!requested || !host || scriptFailed) return;

    if (!host.firstElementChild) {
      const quote = document.createElement("blockquote");
      quote.className = "instagram-media";
      quote.setAttribute("data-instgrm-permalink", post);
      quote.setAttribute("data-instgrm-version", "14");
      host.append(quote);
    }

    let frame: HTMLIFrameElement | null = null;
    const confirmSize = () => {
      if (!frame || frame.offsetHeight <= 80) return;
      const width = viewport.current?.clientWidth;
      if (width) onMeasure(width / (frame.offsetHeight * Number(host.style.zoom || 1)));
      setStatus("ready");
    };
    const size = new ResizeObserver(confirmSize);
    const failed = () => setStatus("failed");
    const observeFrame = () => {
      const next = host.querySelector("iframe");
      if (!next || next === frame) return;
      frame = next;
      frame.title = `Publicação de ${name} no Instagram`;
      frame.addEventListener("load", confirmSize);
      frame.addEventListener("error", failed);
      size.observe(frame);
    };
    const mutation = new MutationObserver(observeFrame);
    mutation.observe(host, { childList: true, subtree: true });
    observeFrame();
    processInstagramEmbeds();

    const timeout = window.setTimeout(() => {
      setStatus((current) => current === "ready" ? current : "failed");
    }, 18000);

    return () => {
      window.clearTimeout(timeout);
      mutation.disconnect();
      size.disconnect();
      frame?.removeEventListener("load", confirmSize);
      frame?.removeEventListener("error", failed);
    };
  }, [name, onMeasure, post, requested, scriptFailed]);

  const unavailable = scriptFailed || status === "failed";
  const ready = !scriptFailed && status === "ready";

  return (
    <div ref={viewport} data-instagram-embed data-ready={ready} className="peer relative col-start-1 row-start-1 min-w-0">
      <div ref={mount} className={`[&>iframe]:block ${unavailable ? "hidden" : ""}`} />
      {unavailable && (
        <div className="absolute inset-x-0 bottom-3 z-20 flex justify-center">
          <a href={post} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center justify-center bg-[#191919] px-3 text-xs font-medium text-foreground underline-offset-4 hover:underline">
            Ver publicação
          </a>
        </div>
      )}
    </div>
  );
}
