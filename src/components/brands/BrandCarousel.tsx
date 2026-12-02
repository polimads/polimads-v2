"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Script from "next/script";
import { flushSync } from "react-dom";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type RefObject } from "react";
import { InstagramEmbed, processInstagramEmbeds } from "./InstagramEmbed";
import type { Brand } from "./brands";

type GalleryBrand = Pick<Brand, "id" | "name" | "mediaType" | "instagramPost" | "objectPosition" | "poster" | "video">;
type Drag = { id: number; x: number; y: number; origin: number; moving: boolean };
const wrap = (value: number, period: number) => ((value % period) + period) % period;

function BrandCover({ brand }: { brand: GalleryBrand }) {
  const [posterFailed, setPosterFailed] = useState(false);
  return (
    <div aria-hidden="true" data-brand-cover className="pointer-events-none relative z-10 col-start-1 row-start-1 aspect-[var(--brand-media-ratio,0.8)] self-start overflow-hidden rounded-[2px] bg-[#242220] peer-data-[ready=true]:opacity-0 motion-safe:peer-data-[ready=true]:transition-opacity">
      {brand.poster && !posterFailed ? (
        <Image src={brand.poster} alt="" fill sizes="(min-width: 1024px) 28vw, (min-width: 768px) 31vw, 70vw" loading="eager" className="object-cover" style={{ objectPosition: brand.objectPosition }} draggable={false} onError={() => setPosterFailed(true)} />
      ) : (
        <span className="absolute inset-0 grid place-items-center px-4 text-center text-xs text-muted">Capa indisponível</span>
      )}
    </div>
  );
}

function BrandFilm({ brand, video }: { brand: GalleryBrand; video: RefObject<HTMLVideoElement | null> }) {
  const [playing, setPlaying] = useState(false);
  const source = brand.video;

  useLayoutEffect(() => {
    const player = video.current;
    if (!player || !source) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let revision = 0;

    const sync = () => {
      const request = ++revision;
      if (reduced.matches || !visible || document.hidden) {
        player.pause();
        setPlaying(false);
        return;
      }
      if (!player.hasAttribute("src")) player.src = source;
      void player.play().then(() => {
        if (request === revision) setPlaying(true);
      }).catch(() => {
        if (request === revision) setPlaying(false);
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.12;
      sync();
    }, { threshold: 0.12 });
    observer.observe(player);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      revision++;
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      player.pause();
      player.removeAttribute("src");
      player.load();
    };
  }, [source, video]);

  return (
    <div data-ready={playing} className="peer relative col-start-1 row-start-1 overflow-hidden rounded-[2px]">
      {source && (
        <video ref={video} muted loop playsInline preload="none" aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
          style={{ objectPosition: brand.objectPosition }} onError={() => setPlaying(false)}
        />
      )}
    </div>
  );
}

export function BrandCarousel({ brands }: { brands: readonly GalleryBrand[] }) {
  const id = useId();
  const carousel = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const offset = useRef(0);
  const step = useRef(0);
  const inset = useRef(0);
  const drag = useRef<Drag | null>(null);
  const target = useRef<number | null>(null);
  const animation = useRef(0);
  const [active, setActive] = useState<number | null>(0);
  const [mediaRatio, setMediaRatio] = useState(0.8);
  const suppressClick = useRef(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [touchOnly, setTouchOnly] = useState(false);
  const [autoRequested, setAutoRequested] = useState(false);
  const [instagramRequested, setInstagramRequested] = useState(false);
  const [instagramFailed, setInstagramFailed] = useState(false);
  const requestInstagram = useCallback(() => setInstagramRequested(true), []);
  const count = brands.length;
  const loop = count >= 6;
  const userPaused = paused || (touchOnly && !autoRequested && brands.some(({ mediaType }) => mediaType === "instagram"));

  const stopPlayback = useCallback(() => {
    video.current?.pause();
    flushSync(() => setActive(null));
  }, []);

  const measureMedia = useCallback((ratio: number) => {
    setMediaRatio((current) => Math.abs(ratio - current) < 0.005 ? current : ratio);
  }, []);

  const place = useCallback((list: HTMLUListElement) => {
    if (!step.current) return;
    const period = count * step.current;
    const width = list.clientWidth - inset.current * 2;
    const center = list.clientWidth / 2;
    Array.from(list.children).forEach((tile, index) => {
      const x = inset.current + wrap(index * step.current - offset.current - inset.current + period / 2, period) - period / 2;
      if (!(tile instanceof HTMLElement)) return;
      const distance = Math.abs(x + width / 2 - center) / step.current;
      const near = Math.min(1, distance);
      const far = Math.min(1, Math.max(0, distance - 1));
      const scale = 1.2 - near * 0.25 - far * 0.08;
      const edge = (width - width * scale) / 2;
      tile.style.setProperty("--brand-x", `${x}px`);
      tile.style.setProperty("--brand-scale", String(scale));
      tile.style.setProperty("--brand-z", String(400 - Math.round(distance * 100)));
      tile.style.setProperty("--brand-depth", `${-64 * near - 48 * far}px`);
      tile.style.setProperty("--brand-drop", `${24 * near + 12 * far}px`);
      tile.style.setProperty("--brand-shadow", String(0.06 + 0.18 * (1 - near) ** 2));
      tile.toggleAttribute("inert", x + width - edge <= 0 || x + edge >= list.clientWidth);
    });
  }, [count]);

  useLayoutEffect(() => {
    const element = viewport.current;
    const list = track.current;
    if (!loop || !element || !list) return;
    const measure = () => {
      const tile = list.firstElementChild;
      if (!(tile instanceof HTMLElement)) return;
      const width = tile.offsetWidth;
      if (!width) return;
      const nextStep = width * 0.94;
      const nextInset = (element.clientWidth - width) / 2;
      const tallest = Math.max(...Array.from(list.children, (card) => (card as HTMLElement).offsetHeight));
      list.style.setProperty("--cover-space", `${Math.ceil(tallest * 0.2) + 24}px`);
      if (step.current === nextStep && inset.current === nextInset) return;
      offset.current = step.current
        ? (offset.current + inset.current) / step.current * nextStep - nextInset
        : -nextInset;
      step.current = nextStep;
      inset.current = nextInset;
      if (target.current !== null) {
        cancelAnimationFrame(animation.current);
        offset.current = nextStep * Math.round((offset.current + nextInset) / nextStep) - nextInset;
        target.current = null;
        const index = wrap(Math.round((offset.current + nextInset) / nextStep), count);
        requestAnimationFrame(() => setActive(index));
      }
      place(list);
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    for (const tile of list.children) resize.observe(tile);
    return () => resize.disconnect();
  }, [count, loop, place]);

  useEffect(() => {
    const element = viewport.current;
    if (!element || !loop) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.2), { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [loop]);

  useEffect(() => {
    const element = viewport.current;
    if (!element || !loop) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(hover: none) and (pointer: coarse)");
    const syncPreferences = () => {
      setReduced(motion.matches);
      setTouchOnly(coarse.matches);
    };
    const syncPage = () => setPageVisible(!document.hidden);
    let focusCheck = 0;
    const checkFrameFocus = () => {
      window.clearTimeout(focusCheck);
      focusCheck = window.setTimeout(() => {
        if (document.activeElement instanceof HTMLIFrameElement && element.contains(document.activeElement)) setPaused(true);
      }, 0);
    };
    const initial = requestAnimationFrame(() => { syncPreferences(); syncPage(); });
    motion.addEventListener("change", syncPreferences);
    coarse.addEventListener("change", syncPreferences);
    document.addEventListener("visibilitychange", syncPage);
    window.addEventListener("blur", checkFrameFocus);
    return () => {
      cancelAnimationFrame(initial);
      cancelAnimationFrame(animation.current);
      window.clearTimeout(focusCheck);
      motion.removeEventListener("change", syncPreferences);
      coarse.removeEventListener("change", syncPreferences);
      document.removeEventListener("visibilitychange", syncPage);
      window.removeEventListener("blur", checkFrameFocus);
    };
  }, [loop]);

  const moveTo = useCallback((next: number) => {
    const list = track.current;
    if (!list || !step.current) return;
    cancelAnimationFrame(animation.current);
    stopPlayback();
    target.current = next;
    const from = offset.current;
    const finish = () => {
      const index = wrap(Math.round((next + inset.current) / step.current), count);
      offset.current = index * step.current - inset.current;
      target.current = null;
      place(list);
      setActive(index);
      setFocused(carousel.current?.matches(":focus-within") ?? false);
    };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || Math.abs(next - from) < 0.1) {
      finish();
      return;
    }
    const started = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / 820);
      if (t >= 1 || motion.matches || document.hidden) {
        finish();
        return;
      }
      offset.current = from + (next - from) * (t * t * (3 - 2 * t));
      place(list);
      animation.current = requestAnimationFrame(tick);
    };
    animation.current = requestAnimationFrame(tick);
  }, [count, place, stopPlayback]);

  useEffect(() => {
    const element = viewport.current;
    if (!element || !loop || active === null || userPaused || reduced || hovered || focused || dragging || !pageVisible || !visible) return;
    const timer = window.setTimeout(() => {
      if (element.matches(":focus-within")) {
        if (document.activeElement instanceof HTMLIFrameElement) setPaused(true);
        return;
      }
      moveTo(offset.current + step.current);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [active, dragging, focused, hovered, loop, moveTo, pageVisible, reduced, userPaused, visible]);

  function move(direction: number) {
    setPaused(true);
    moveTo((target.current ?? offset.current) + step.current * direction);
  }

  function select(index: number) {
    setPaused(true);
    const current = (offset.current + inset.current) / step.current;
    const relative = wrap(index - current + count / 2, count) - count / 2;
    moveTo(Math.round(current + relative) * step.current - inset.current);
  }

  function pointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!loop || !event.isPrimary || event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest("a, button:not([data-cover-select])")) return;
    suppressClick.current = false;
    setPaused(true);
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, origin: offset.current, moving: false };
    setDragging(true);
  }

  function pointerMove(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    const list = track.current;
    if (!current || !list || current.id !== event.pointerId) return;
    const distance = event.clientX - current.x;
    if (!current.moving) {
      if (Math.abs(distance) < 7 || Math.abs(distance) <= Math.abs(event.clientY - current.y)) return;
      cancelAnimationFrame(animation.current);
      target.current = null;
      current.origin = offset.current;
      current.moving = true;
      suppressClick.current = true;
      stopPlayback();
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    offset.current = current.origin - Math.max(-step.current, Math.min(step.current, distance));
    place(list);
  }

  function pointerEnd(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
    if (!current.moving) return;
    const distance = event.clientX - current.x;
    const advance = !cancelled && Math.abs(distance) >= Math.min(64, step.current * 0.23);
    const origin = Math.round((current.origin + inset.current) / step.current);
    moveTo((origin - (advance ? Math.sign(distance) : 0)) * step.current - inset.current);
  }

  if (!count) return null;

  return (
    <div ref={carousel} className="group/coverflow relative"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onPointerOver={(event) => { if (event.target instanceof HTMLIFrameElement) setPaused(true); }}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      {instagramRequested && (
        <Script id="polimads-instagram-embed" src="https://www.instagram.com/embed.js" strategy="afterInteractive"
          onReady={processInstagramEmbeds} onError={() => setInstagramFailed(true)}
        />
      )}
      {(loop || brands.some(({ video }) => video)) && (
        <button type="button" aria-controls={id} onClick={() => { setPaused(!userPaused); setAutoRequested(true); }}
          className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-1/2 focus:z-[500] focus:-translate-x-1/2 focus:bg-[#191919] focus:px-4 focus:py-3"
        >
          {userPaused ? "Retomar carrossel de marcas" : "Pausar carrossel de marcas"}
        </button>
      )}
      {loop && (
        <div className="pointer-events-none absolute inset-x-1 top-1/2 z-[450] flex -translate-y-1/2 justify-between md:inset-x-5">
          {([-1, 1] as const).map((direction) => {
            const Icon = direction === -1 ? ChevronLeft : ChevronRight;
            return (
              <button key={direction} type="button" aria-controls={id}
                aria-label={direction === -1 ? "Marca anterior" : "Próxima marca"}
                onClick={() => move(direction)}
                className="pointer-events-auto grid size-11 cursor-pointer place-items-center rounded-full border border-white/25 bg-black/65 text-white opacity-85 group-hover/coverflow:opacity-100 hover:bg-black/90 focus-visible:opacity-100 md:opacity-65 motion-safe:transition"
              >
                <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            );
          })}
        </div>
      )}
      <div className="[container-type:inline-size]">
        <div id={id} ref={viewport} tabIndex={0} role="region" aria-label="Galeria de marcas" aria-describedby={`${id}-help`}
          onKeyDown={(event) => {
            if (!loop || event.target !== event.currentTarget || (event.key !== "ArrowRight" && event.key !== "ArrowLeft")) return;
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }}
          onClickCapture={(event) => {
            if (!suppressClick.current || event.detail === 0) return;
            suppressClick.current = false;
            event.preventDefault();
            event.stopPropagation();
          }}
          onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd}
          onPointerCancel={(event) => pointerEnd(event, true)}
          onLostPointerCapture={(event) => { if (event.target === event.currentTarget) pointerEnd(event, true); }}
          onPointerLeave={(event) => { if (!drag.current?.moving) pointerEnd(event, true); }}
          className={`select-none focus-visible:outline-offset-[-3px] ${loop ? "touch-pan-y overflow-x-clip" : "overflow-x-auto"}`}
        >
          <ul ref={track}
            style={{ "--brand-media-ratio": mediaRatio } as CSSProperties}
            className={`relative [--brand-width:min(69cqw,calc((100cqw_-_6rem)_/_1.2))] md:[--brand-width:31cqw] lg:[--brand-width:calc(100cqw_/_3.65)] ${loop ? "grid grid-cols-[minmax(0,1fr)] pt-5 pb-[var(--cover-space,5rem)] [perspective:4400px] [--brand-inset:calc((100cqw_-_var(--brand-width))_/_2)]" : "flex w-max gap-4 px-4"}`}
          >
            {brands.map((brand, index) => {
              const central = !loop || index === active;
              const canPlay = index === active;
              const initial = index >= Math.ceil(count / 2) ? index - count : index;
              const distance = Math.min(2, Math.abs(initial));
              return (
              <li key={brand.id} data-brand={brand.id} data-centered={central ? "true" : undefined}
                className={`w-[var(--brand-width)] shrink-0 ${loop ? "relative col-start-1 row-start-1 self-start [z-index:var(--brand-z)] [transform:translate3d(var(--brand-x),var(--brand-drop),var(--brand-depth))]" : ""}`}
                style={loop ? {
                  "--brand-x": `calc(var(--brand-width) * ${initial * 0.94} + var(--brand-inset))`,
                  "--brand-scale": [1.2, 0.95, 0.87][distance],
                  "--brand-z": 400 - distance * 100,
                  "--brand-depth": `${distance * -56}px`,
                  "--brand-drop": `${distance * 18}px`,
                  "--brand-shadow": distance ? 0.06 : 0.24,
                } as CSSProperties : undefined}
              >
                <div className={loop ? "relative origin-top [scale:var(--brand-scale)]" : undefined}>
                  <div inert={!central} className={`grid min-w-0 ${loop ? "relative rounded-[3px] [box-shadow:0_22px_42px_rgba(0,0,0,var(--brand-shadow))]" : ""}`}>
                    {canPlay && brand.mediaType === "instagram" && brand.instagramPost ? (
                      <InstagramEmbed name={brand.name} post={brand.instagramPost} requestScript={requestInstagram} scriptFailed={instagramFailed} onMeasure={measureMedia} />
                    ) : canPlay && brand.mediaType === "video" && brand.video ? (
                      <BrandFilm brand={brand} video={video} />
                    ) : null}
                    <BrandCover brand={brand} />
                  </div>
                  <p className="flex min-h-11 cursor-grab items-center justify-center px-2 pt-2 text-center text-sm font-medium tracking-wide text-[#404040] sm:text-base">{brand.name}</p>
                  {!central && (
                    <button type="button" data-cover-select tabIndex={-1} aria-label={`Centralizar ${brand.name}`}
                      onClick={() => select(index)} className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing"
                    />
                  )}
                </div>
              </li>
              );
            })}
          </ul>
        </div>
      </div>
      <p id={`${id}-help`} className="sr-only">{loop ? "Use as setas do teclado para percorrer a galeria." : "Galeria com navegação horizontal."}</p>
    </div>
  );
}
