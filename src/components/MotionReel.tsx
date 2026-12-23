"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { MOTION_VIDEOS, posterSrc, videoSrc, type MotionVideo } from "@/lib/media";
import { Eyebrow, Reveal } from "@/components/ui";

export default function MotionReel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });
  const [edges, setEdges] = useState({ start: true, end: false });
  const reduceMotion = useReducedMotion();
  const [rowNear, setRowNear] = useState(false);

  // Posters are only fetched once the row is close to the screen.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRowNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "500px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const updateEdges = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  };

  const scrollByCards = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: reduceMotion ? "auto" : "smooth" });
  };

  // Mouse drag (touch and trackpads already scroll natively).
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = e.currentTarget;
    drag.current = { active: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.style.scrollSnapType = "none";
      e.currentTarget.style.cursor = "grabbing";
    }
    if (d.moved) e.currentTarget.scrollLeft = d.startScroll - dx;
  };
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    e.currentTarget.style.scrollSnapType = "";
    e.currentTarget.style.cursor = "";
  };
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  return (
    <section id="motion" aria-labelledby="motion-title" className="on-dark relative overflow-hidden bg-navy-950 py-20 sm:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
        <Reveal className="max-w-xl">
          <Eyebrow tone="light">Bhutan in Motion</Eyebrow>
          <h2 id="motion-title" className="mt-4 font-display text-4xl font-bold text-cream-50 sm:text-5xl">
            Short films from the road
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream-100/70">
            Festival courtyards, rice fields under cloud and the wildlife of the forest, filmed on
            the road with guests.
          </p>
        </Reveal>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            disabled={edges.start}
            aria-label="Previous videos"
            aria-controls="motion-reel"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-cream-50/25 text-cream-50 transition-[background-color,opacity] duration-200 hover:bg-cream-50/10 disabled:opacity-30"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            disabled={edges.end}
            aria-label="Next videos"
            aria-controls="motion-reel"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-cream-50/25 text-cream-50 transition-[background-color,opacity] duration-200 hover:bg-cream-50/10 disabled:opacity-30"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <div
        id="motion-reel"
        ref={scrollerRef}
        role="region"
        aria-label="Bhutan in motion videos. Scroll sideways or use the arrow buttons."
        tabIndex={0}
        onScroll={updateEdges}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        className="no-scrollbar mt-12 flex cursor-grab snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto overscroll-x-contain px-4 pb-4 select-none sm:scroll-px-6 sm:gap-6 sm:px-6 lg:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {MOTION_VIDEOS.map((video, i) => (
          <ReelCard key={video.slug} video={video} index={i} reduceMotion={!!reduceMotion} posterReady={rowNear} />
        ))}
      </div>
    </section>
  );
}

function ReelCard({
  video,
  index,
  reduceMotion,
  posterReady,
}: {
  video: MotionVideo;
  index: number;
  reduceMotion: boolean;
  posterReady: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [userPlayed, setUserPlayed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          nearObserver.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    const visibleObserver = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.6,
    });
    nearObserver.observe(el);
    visibleObserver.observe(el);
    return () => {
      nearObserver.disconnect();
      visibleObserver.disconnect();
    };
  }, []);

  const shouldPlay = near && visible && !userPaused && (!reduceMotion || userPlayed);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (shouldPlay) el.play().catch(() => {});
    else el.pause();
  }, [shouldPlay]);

  const toggle = () => {
    if (shouldPlay) {
      setUserPaused(true);
    } else {
      setUserPaused(false);
      setUserPlayed(true);
      setNear(true);
    }
  };

  const size =
    video.shape === "wide"
      ? "h-[24rem] w-[86vw] sm:h-[28rem] sm:w-auto sm:aspect-video"
      : "h-[24rem] aspect-[9/16] sm:h-[28rem]";

  return (
    <figure className="shrink-0 snap-start">
      <div className={`group relative overflow-hidden rounded-2xl bg-navy-900 ${size}`}>
        <video
          ref={ref}
          src={near ? videoSrc(video.slug) : undefined}
          poster={posterReady ? posterSrc(video.slug) : undefined}
          muted
          loop
          playsInline
          preload="none"
          aria-label={video.caption}
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950/70 to-transparent" />
        <button
          type="button"
          onClick={toggle}
          aria-label={`${shouldPlay ? "Pause" : "Play"} video: ${video.caption}`}
          className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-navy-950/60 text-cream-50 backdrop-blur-sm transition-[background-color,transform] duration-200 hover:scale-105 hover:bg-navy-950/80"
        >
          {shouldPlay ? <Pause size={18} /> : <Play size={18} className="translate-x-px" />}
        </button>
      </div>
      <figcaption className="mt-3 flex w-0 min-w-full items-baseline gap-3 text-base leading-snug text-cream-100/80">
        <span className="font-display text-gold-300">{String(index + 1).padStart(2, "0")}</span>
        {video.caption}
      </figcaption>
    </figure>
  );
}
