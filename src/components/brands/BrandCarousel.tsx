"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent, type VideoHTMLAttributes } from "react";
import type { Brand } from "./brands";

type GalleryBrand = Pick<Brand, "id" | "name" | "instagramPost" | "instagramProfile" | "objectPosition" | "poster" | "video">;
type Drag = { id: number; x: number; y: number; origin: number; moving: boolean };
const wrap = (value: number, period: number) => ((value % period) + period) % period;
const findPlayer = (root: HTMLDivElement | null, brandId: string) =>
  Array.from(root?.querySelectorAll<HTMLVideoElement>("video[data-brand-video]") ?? []).find((player) => player.dataset.brandVideo === brandId);

function ManagedVideo({ brandId, onRelease, ...props }: VideoHTMLAttributes<HTMLVideoElement> & { brandId: string; onRelease: (brandId: string) => void }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => () => {
    const player = video.current;
    player?.pause();
    onRelease(brandId);
  }, [brandId, onRelease]);
  return <video ref={video} {...props} />;
}

export function BrandCarousel({ brands }: { brands: readonly GalleryBrand[] }) {
  const id = useId();
  const carousel = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const progress = useRef(new Map<string, HTMLSpanElement>());
  const offset = useRef(0);
  const step = useRef(0);
  const inset = useRef(0);
  const drag = useRef<Drag | null>(null);
  const target = useRef<number | null>(null);
  const pendingReset = useRef<string | null>(null);
  const animation = useRef(0);
  const suppressClick = useRef(false);
  const [active, setActive] = useState(() => Math.max(0, brands.findIndex((brand) => brand.video)));
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [manualPlay, setManualPlay] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [readyIds, setReadyIds] = useState<Set<string>>(() => new Set());
  const count = brands.length;
  const videoBrands = useMemo(() => brands.filter((brand) => Boolean(brand.video)), [brands]);
  const current = brands[active];
  const activeVideo = current?.video ? current : undefined;
  const activeVideoId = activeVideo?.id;
  const videoCenter = activeVideo
    ? videoBrands.findIndex((brand) => brand.id === activeVideo.id)
    : Math.max(0, videoBrands.findIndex((brand) => brands.indexOf(brand) > active));
  const preloadIds = useMemo(() => {
    if (!videoBrands.length || !near) return new Set<string>();
    const center = videoCenter < 0 ? 0 : videoCenter;
    return new Set([-1, 0, 1].map((delta) => videoBrands[wrap(center + delta, videoBrands.length)].id));
  }, [near, videoBrands, videoCenter]);
  const releaseReady = useCallback((brandId: string) => {
    setReadyIds((items) => {
      if (!items.has(brandId)) return items;
      const next = new Set(items);
      next.delete(brandId);
      return next;
    });
  }, []);
  const markReady = useCallback((brandId: string) => setReadyIds((items) => new Set(items).add(brandId)), []);

  const place = useCallback((list: HTMLUListElement) => {
    if (!step.current) return;
    const period = count * step.current;
    const width = list.clientWidth - inset.current * 2;
    const center = list.clientWidth / 2;
    Array.from(list.children).forEach((tile, index) => {
      const x = inset.current + wrap(index * step.current - offset.current - inset.current + period / 2, period) - period / 2;
      if (!(tile instanceof HTMLElement)) return;
      const distance = Math.abs(x + width / 2 - center) / step.current;
      const scale = distance < 0.5 ? 1 : distance < 1.5 ? 0.91 : 0.76;
      const edge = (width - width * scale) / 2;
      const opacity = distance < 0.5 ? 1 : distance < 1.5 ? 0.7 : 0.4;
      tile.style.setProperty("--brand-x", `${x}px`);
      tile.style.setProperty("--brand-scale", String(scale));
      tile.style.setProperty("--brand-opacity", String(opacity));
      tile.style.setProperty("--brand-z", String(400 - Math.round(distance * 100)));
      tile.style.setProperty("--brand-depth", `${-64 * Math.min(1, distance) - 48 * Math.min(1, Math.max(0, distance - 1))}px`);
      tile.style.setProperty("--brand-drop", `${24 * Math.min(1, distance) + 12 * Math.min(1, Math.max(0, distance - 1))}px`);
      tile.style.setProperty("--brand-shadow", String(0.04 + 0.16 * Math.max(0, 1 - distance) ** 2));
      tile.toggleAttribute("inert", x + width - edge <= 0 || x + edge >= list.clientWidth);
    });
  }, [count]);

  useLayoutEffect(() => {
    const element = viewport.current;
    const list = track.current;
    if (!element || !list || count < 2) return;
    const measure = () => {
      const tile = list.firstElementChild;
      if (!(tile instanceof HTMLElement)) return;
      const width = tile.offsetWidth;
      if (!width) return;
      const nextStep = width * 0.94;
      const nextInset = (element.clientWidth - width) / 2;
      if (step.current === nextStep && inset.current === nextInset) return;
      offset.current = step.current
        ? (offset.current + inset.current) / step.current * nextStep - nextInset
        : active * nextStep - nextInset;
      step.current = nextStep;
      inset.current = nextInset;
      if (target.current !== null) {
        cancelAnimationFrame(animation.current);
        offset.current = nextStep * Math.round((offset.current + nextInset) / nextStep) - nextInset;
        target.current = null;
        setActive(wrap(Math.round((offset.current + nextInset) / nextStep), count));
      }
      place(list);
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    for (const tile of list.children) resize.observe(tile);
    return () => resize.disconnect();
  }, [active, count, place]);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const nearObserver = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: "550px 0px", threshold: 0 });
    const visibleObserver = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.15), { threshold: [0, 0.15] });
    nearObserver.observe(element);
    visibleObserver.observe(element);
    return () => { nearObserver.disconnect(); visibleObserver.disconnect(); };
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    sync();
    const syncPage = () => setPageVisible(!document.hidden);
    syncPage();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", syncPage);
    return () => { motion.removeEventListener("change", sync); document.removeEventListener("visibilitychange", syncPage); };
  }, []);

  useEffect(() => {
    const availablePlayers = Array.from(viewport.current?.querySelectorAll<HTMLVideoElement>("video[data-brand-video]") ?? []);
    for (const player of availablePlayers) {
      const videoId = player.dataset.brandVideo;
      if (videoId !== activeVideoId) {
        player.pause();
        player.muted = true;
      } else {
        player.muted = !soundEnabled;
      }
    }
    const player = activeVideoId ? findPlayer(viewport.current, activeVideoId) : undefined;
    if (player && pendingReset.current === activeVideoId && player.readyState >= 1) {
      player.currentTime = 0;
      pendingReset.current = null;
    }
    const shouldPlay = Boolean(player && near && visible && pageVisible && !manualPaused && (!reduced || manualPlay));
    if (!player || !shouldPlay) {
      player?.pause();
      setPlaying(false);
      return;
    }
    let cancelled = false;
    player.muted = !soundEnabled;
    player.playsInline = true;
    void player.play().catch(() => {
      if (!cancelled) {
        setPlaying(false);
        if (soundEnabled) setSoundEnabled(false);
        else setManualPaused(true);
      }
    });
    return () => { cancelled = true; };
  }, [activeVideoId, manualPaused, manualPlay, near, pageVisible, preloadIds, reduced, soundEnabled, visible]);

  const moveToIndex = useCallback((index: number, resume = true) => {
    const list = track.current;
    if (!list || !step.current) { setActive(wrap(index, count)); return; }
    const targetBrand = brands[wrap(index, count)];
    pendingReset.current = targetBrand?.video ? targetBrand.id : null;
    if (targetBrand?.video) {
      const meter = progress.current.get(targetBrand.id);
      if (meter) meter.style.width = "0%";
    }
    cancelAnimationFrame(animation.current);
    findPlayer(viewport.current, activeVideoId ?? "")?.pause();
    setPlaying(false);
    if (resume) { setManualPaused(false); setManualPlay(false); }
    const currentPosition = (offset.current + inset.current) / step.current;
    const relative = wrap(index - currentPosition + count / 2, count) - count / 2;
    const next = Math.round(currentPosition + relative) * step.current - inset.current;
    target.current = next;
    const from = offset.current;
    const finish = () => {
      const selected = wrap(Math.round((next + inset.current) / step.current), count);
      offset.current = selected * step.current - inset.current;
      target.current = null;
      place(list);
      setActive(selected);
    };
    if (reduced || Math.abs(next - from) < 0.1) { finish(); return; }
    const started = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / 650);
      if (t >= 1 || document.hidden) { finish(); return; }
      offset.current = from + (next - from) * (t * t * (3 - 2 * t));
      place(list);
      animation.current = requestAnimationFrame(tick);
    };
    animation.current = requestAnimationFrame(tick);
  }, [activeVideoId, brands, count, place, reduced]);

  useEffect(() => () => {
    cancelAnimationFrame(animation.current);
    for (const player of viewport.current?.querySelectorAll<HTMLVideoElement>("video[data-brand-video]") ?? []) player.pause();
  }, []);

  const onEnded = useCallback(() => {
    if (!activeVideoId || !videoBrands.length) return;
    const nextIndex = wrap(videoBrands.findIndex((brand) => brand.id === activeVideoId) + 1, videoBrands.length);
    if (nextIndex === 0) for (const meter of progress.current.values()) meter.style.width = "0%";
    moveToIndex(brands.indexOf(videoBrands[nextIndex]));
  }, [activeVideoId, brands, moveToIndex, videoBrands]);

  const move = (direction: number) => moveToIndex(active + direction);
  const select = (index: number) => moveToIndex(index);
  const playPause = () => {
    if (playing) { setManualPaused(true); setManualPlay(false); }
    else { setManualPaused(false); setManualPlay(true); }
  };

  function pointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest("a, button:not([data-cover-select]):not([data-cover-play])")) return;
    suppressClick.current = false;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, origin: offset.current, moving: false };
  }

  function pointerMove(event: PointerEvent<HTMLDivElement>) {
    const currentDrag = drag.current;
    const list = track.current;
    if (!currentDrag || !list || currentDrag.id !== event.pointerId) return;
    const distance = event.clientX - currentDrag.x;
    if (!currentDrag.moving) {
      if (Math.abs(distance) < 7 || Math.abs(distance) <= Math.abs(event.clientY - currentDrag.y)) return;
      currentDrag.moving = true;
      suppressClick.current = true;
      findPlayer(viewport.current, activeVideoId ?? "")?.pause();
      setPlaying(false);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    offset.current = currentDrag.origin - Math.max(-step.current, Math.min(step.current, distance));
    place(list);
  }

  function pointerEnd(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const currentDrag = drag.current;
    if (!currentDrag || currentDrag.id !== event.pointerId) return;
    drag.current = null;
    if (!currentDrag.moving) return;
    const distance = event.clientX - currentDrag.x;
    const advance = !cancelled && Math.abs(distance) >= Math.min(64, step.current * 0.23);
    const origin = Math.round((currentDrag.origin + inset.current) / step.current);
    moveToIndex(origin - (advance ? Math.sign(distance) : 0));
  }

  if (!count) return null;

  return (
    <div ref={carousel} className="group/coverflow relative [container-type:inline-size]">
      <div className="pointer-events-none absolute inset-x-1 top-[53%] z-[450] flex -translate-y-1/2 justify-between md:inset-x-5">
        {([-1, 1] as const).map((direction) => {
          const Icon = direction === -1 ? ChevronLeft : ChevronRight;
          return <button key={direction} type="button" aria-label={direction === -1 ? "Marca anterior" : "Próxima marca"} onClick={() => move(direction)}
            className="pointer-events-auto grid size-11 cursor-pointer place-items-center rounded-full border border-[#d9d9d9] bg-white text-[#101010] shadow-sm hover:bg-[#f7f7f7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6518] motion-safe:transition">
            <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
          </button>;
        })}
      </div>
      <div className="[container-type:inline-size]">
        <div id={id} ref={viewport} tabIndex={0} role="region" aria-label="Vitrine audiovisual de marcas" aria-describedby={`${id}-help`}
          onKeyDown={(event) => { if (event.target !== event.currentTarget || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return; event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); }}
          onClickCapture={(event) => { if (!suppressClick.current || event.detail === 0) return; suppressClick.current = false; event.preventDefault(); event.stopPropagation(); }}
          onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={(event) => pointerEnd(event, true)}
          onLostPointerCapture={(event) => { if (event.target === event.currentTarget) pointerEnd(event, true); }}
          className="touch-pan-y overflow-x-clip select-none focus-visible:outline-offset-[-3px]"
        >
          <ul ref={track} className="relative grid grid-cols-[minmax(0,1fr)] [--brand-width:86cqw] pt-5 pb-9 [perspective:4400px] [--brand-inset:calc((100cqw_-_var(--brand-width))_/_2)] md:[--brand-width:31cqw] lg:[--brand-width:calc(100cqw_/_3.65)]">
            {brands.map((brand, index) => {
              const central = index === active;
              const videoInWindow = Boolean(brand.video && preloadIds.has(brand.id));
              const ready = readyIds.has(brand.id);
              const initial = wrap(index - active + Math.floor(count / 2), count) - Math.floor(count / 2);
              const initialDistance = Math.min(2, Math.abs(initial));
              return <li key={brand.id} data-brand={brand.id} data-centered={central ? "true" : undefined}
                className="relative col-start-1 row-start-1 w-[var(--brand-width)] shrink-0 self-start [transform:translate3d(var(--brand-x),var(--brand-drop),var(--brand-depth))] [z-index:var(--brand-z)]"
                style={{ "--brand-x": `calc(var(--brand-width) * ${initial * 0.94} + var(--brand-inset))`, "--brand-scale": [1, 0.91, 0.76][initialDistance], "--brand-opacity": [1, 0.7, 0.4][initialDistance], "--brand-z": 400 - initialDistance * 100, "--brand-depth": `${initialDistance * -56}px`, "--brand-drop": `${initialDistance * 18}px`, "--brand-shadow": initialDistance ? 0.04 : 0.2 } as CSSProperties}
              >
                <div className="relative origin-top [scale:var(--brand-scale)] [opacity:var(--brand-opacity)]">
                  <div className="relative grid min-w-0 rounded-[10px] [box-shadow:0_22px_42px_rgba(0,0,0,var(--brand-shadow))]">
                    <div aria-hidden="true" className="pointer-events-none relative z-10 col-start-1 row-start-1 aspect-[9/16] overflow-hidden rounded-[10px] bg-[#242220]">
                      {brand.poster && <Image src={brand.poster} alt="" fill sizes="(min-width: 1024px) 28vw, (min-width: 768px) 31vw, 70vw" loading={central ? "eager" : "lazy"} className={`object-cover ${ready && central ? "opacity-0" : "opacity-100"} motion-safe:transition-opacity duration-300`} style={{ objectPosition: brand.objectPosition }} draggable={false} />}
                      {!brand.poster && <span className="absolute inset-0 grid place-items-center px-4 text-center text-xs text-white/75">Capa indisponível</span>}
                    </div>
                    {videoInWindow && brand.video && <ManagedVideo brandId={brand.id} onRelease={releaseReady} data-brand-video={brand.id}
                      src={brand.video} poster={brand.poster} muted playsInline preload="auto"
                      aria-label={`Vídeo de ${brand.name}`} tabIndex={-1}
                      className={`absolute inset-0 z-20 size-full rounded-[10px] object-cover ${ready && central ? "opacity-100" : "opacity-0"} motion-safe:transition-opacity duration-300`}
                      style={{ objectPosition: brand.objectPosition }} onLoadedData={() => markReady(brand.id)}
                      onLoadedMetadata={(event) => { if (pendingReset.current === brand.id) { event.currentTarget.currentTime = 0; pendingReset.current = null; } }}
                      onCanPlay={() => markReady(brand.id)} onPlaying={() => { if (brand.id === activeVideoId) setPlaying(true); }}
                      onPause={() => { if (brand.id === activeVideoId) setPlaying(false); }} onEnded={() => { if (brand.id === activeVideoId) onEnded(); }}
                      onTimeUpdate={(event) => { const player = event.currentTarget; const meter = progress.current.get(brand.id); if (meter && player.duration) meter.style.width = `${Math.min(1, player.currentTime / player.duration) * 100}%`; }}
                      onError={() => releaseReady(brand.id)}
                    />}
                    {central && activeVideo && !playing && <div className="pointer-events-none absolute inset-0 z-30 grid place-items-center">
                      <button type="button" data-cover-play onClick={(event) => { event.stopPropagation(); playPause(); }} aria-label="Reproduzir vídeo"
                        className="pointer-events-auto grid size-14 place-items-center rounded-full border border-white/75 bg-black/55 text-white shadow-lg backdrop-blur-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                        <Play size={23} fill="currentColor" aria-hidden="true" />
                      </button>
                    </div>}
                  </div>
                  {!central && <button type="button" data-cover-select tabIndex={-1} aria-label={`Centralizar ${brand.name}`} onClick={() => select(index)} className="absolute inset-0 z-10 cursor-pointer" />}
                </div>
              </li>;
            })}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-3 flex w-[min(86cqw,32rem)] items-center justify-between md:w-[31cqw] lg:w-[calc(100cqw_/_3.65)]">
        <div className="flex min-w-0 items-center gap-2">
          <p aria-live="polite" className="truncate text-sm font-medium text-[#404040] sm:text-base">{current?.name}</p>
          {current?.instagramPost && <a href={current.instagramPost} target="_blank" rel="noreferrer" aria-label={`Publicação original de ${current.name}`} className="grid size-8 shrink-0 place-items-center rounded-full text-[#777] hover:bg-[#f4f4f4] hover:text-[#101010] focus-visible:outline-2 focus-visible:outline-[#ff6518]">↗</a>}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={playPause} disabled={!activeVideo} aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}
            className="grid size-11 place-items-center rounded-full border border-[#d9d9d9] bg-white text-[#101010] shadow-sm disabled:cursor-not-allowed disabled:opacity-40 hover:bg-[#f7f7f7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6518]">
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => setSoundEnabled((value) => !value)} disabled={!activeVideo} aria-label={soundEnabled ? "Desativar áudio" : "Ativar áudio"}
            className="grid size-11 place-items-center rounded-full border border-[#d9d9d9] bg-white text-[#101010] shadow-sm disabled:cursor-not-allowed disabled:opacity-40 hover:bg-[#f7f7f7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6518]">
            {soundEnabled ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div className="mx-auto mt-3 flex w-[min(86cqw,32rem)] items-center justify-center gap-2 md:w-[31cqw] lg:w-[calc(100cqw_/_3.65)]" aria-label="Progresso dos vídeos">
        {videoBrands.map((brand) => (
          <button key={brand.id} type="button" aria-label={`Ir para ${brand.name}`} aria-current={activeVideoId === brand.id ? "true" : undefined}
            onClick={() => select(brands.indexOf(brand))} className="group/progress h-8 min-w-7 flex-1 cursor-pointer py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6518]"
          >
            <span className="block h-[3px] overflow-hidden rounded-full bg-[#e8e8e8]">
              <span ref={(node) => { if (node) progress.current.set(brand.id, node); else progress.current.delete(brand.id); }} className="block h-full w-0 rounded-full bg-[#ff6518]" />
            </span>
          </button>
        ))}
      </div>
      <p id={`${id}-help`} className="sr-only">Use as setas do teclado, os controles laterais ou arraste horizontalmente para navegar pelas marcas. Os vídeos iniciam sem som quando a vitrine está visível.</p>
    </div>
  );
}
