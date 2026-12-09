"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowUpRight, X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

interface ZoomTarget {
  title: string;
  src: string;
}

function ImageZoomLightbox({
  target,
  closeLabel,
  onClose,
}: {
  target: ZoomTarget;
  closeLabel: string;
  onClose: () => void;
}) {
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const movedRef = useRef(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const handleZoomIn = () => {
    setScale((prev) => Math.min(3, +(prev + 0.5).toFixed(2)));
  };

  const handleZoomOut = () => {
    setScale((prev) => {
      const next = Math.max(1, +(prev - 0.5).toFixed(2));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleReset = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (scale <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    movedRef.current = false;
    dragStartRef.current = {
      x: e.clientX - pan.x,
      y: e.clientY - pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || scale <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx - pan.x) > 3 || Math.abs(dy - pan.y) > 3) {
      movedRef.current = true;
    }
    setPan({ x: dx, y: dy });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (movedRef.current) {
      movedRef.current = false;
      return;
    }
    if (scale === 1) {
      setScale(2);
    } else {
      handleReset();
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${target.title} Preview`}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-grey-1200/90 backdrop-blur-md p-4 sm:p-6 select-none"
      onClick={onClose}
    >
      {/* Top Bar: Title & Close Button */}
      <div className="fixed top-4 inset-x-4 sm:top-6 sm:inset-x-8 z-20 flex items-center justify-between pointer-events-none">
        <span className="rounded-full border border-grey-900 bg-grey-1100/85 px-4 py-2 text-xs font-mono text-grey-20 backdrop-blur-md">
          {target.title}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label={closeLabel}
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-grey-900 bg-grey-1100/90 text-grey-20 hover:bg-grey-1000 active:scale-95 transition-all cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Image Wrapper (Clicking inside image zooms/pans; clicking outside closes immediately) */}
      <div
        onClick={handleImageClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${scale})`,
          transition: isDragging ? "none" : "transform 200ms ease-out",
          touchAction: scale > 1 ? "none" : "manipulation",
        }}
        className={`relative w-full max-w-3xl aspect-[16/10] overflow-hidden rounded-md border border-grey-900 bg-grey-1200 ${
          scale > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
        }`}
      >
        <Image
          src={target.src}
          alt={`${target.title} Full Preview`}
          fill
          sizes="100vw"
          className="object-cover pointer-events-none"
          priority
        />
      </div>

      {/* Bottom Floating Zoom Controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="fixed bottom-6 z-20 flex items-center gap-2 rounded-full border border-grey-900 bg-grey-1100/90 p-2 text-grey-20 backdrop-blur-md"
      >
        <button
          type="button"
          onClick={handleZoomOut}
          disabled={scale <= 1}
          aria-label="Zoom out"
          className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-grey-1000 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ZoomOut className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset zoom"
          className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-mono font-medium text-grey-20 hover:bg-grey-1000 transition-colors cursor-pointer"
        >
          <span>{Math.round(scale * 100)}%</span>
          {scale !== 1 && <RotateCcw className="h-3 w-3 text-grey-300" />}
        </button>

        <button
          type="button"
          onClick={handleZoomIn}
          disabled={scale >= 3}
          aria-label="Zoom in"
          className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-grey-1000 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
      </div>
    </div>,
    document.body,
  );
}

function ProjectImageWithCursor({
  title,
  imageSrc,
  visitLabel,
  zoomLabel,
  onSelect,
}: {
  title: string;
  imageSrc: string;
  visitLabel: string;
  zoomLabel: string;
  onSelect: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isHovered) return;

    let animId: number;

    const render = () => {
      const lerp = 0.25;
      currentPos.current.x +=
        (targetPos.current.x - currentPos.current.x) * lerp;
      currentPos.current.y +=
        (targetPos.current.y - currentPos.current.y) * lerp;

      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [isHovered]);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    targetPos.current = { x, y };
    currentPos.current = { x, y };
    if (pillRef.current) {
      pillRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
    setIsHovered(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    targetPos.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    if (!isHovered) setIsHovered(true);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      targetPos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
    setIsHovered(false);
  };

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      data-cursor-label={visitLabel}
      // Names both actions so the label holds the visible text on every screen: desktop opens the site, touch zooms (design.md 16.3).
      aria-label={`${visitLabel} / ${zoomLabel}: ${title}`}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-line bg-grey-1200 cursor-zoom-in lg:cursor-none"
    >
      {/* Plain <img>: with `images.unoptimized` next/image emits no srcset, so phones would get the 960px file (design.md 16.3). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        srcSet={`${imageSrc.replace("-960.", "-720.")} 720w, ${imageSrc} 960w`}
        sizes="(max-width: 1024px) 92vw, 55vw"
        alt={`${title} Preview`}
        width={960}
        height={600}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />

      {/* Desktop Floating "Visit Page" Pill — Moves freely & clips naturally inside overflow-hidden image frame */}
      <div
        ref={pillRef}
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-0 left-0 z-20 will-change-transform"
      >
        <div
          className={`-translate-x-1/2 -translate-y-1/2 flex h-11 px-5 items-center justify-center rounded-full border border-grey-200 bg-grey-0 text-grey-1200 transition-all duration-200 ease-out ${
            isHovered ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
        >
          <span className="flex items-center gap-1.5 text-xs font-heading tracking-wide whitespace-nowrap">
            <span>{visitLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </span>
        </div>
      </div>

      {/* Mobile Zoom Hint Badge */}
      <div aria-hidden="true" className="lg:hidden absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-grey-900 bg-grey-1200/75 px-3 py-1 text-xs font-medium text-grey-20 backdrop-blur-md pointer-events-none">
        <ZoomIn className="h-3.5 w-3.5" />
        <span>{zoomLabel}</span>
      </div>
    </div>
  );
}

/**
 * Project image: on desktop a "visit" pill follows the cursor and a click opens the project; on touch screens a
 * click opens the full-size image in a zoomable lightbox. The card uses the small thumbnail, the lightbox the full image.
 */
export function ProjectPreview({
  title,
  url,
  thumbSrc,
  fullSrc,
  visitLabel,
  zoomLabel,
  closeLabel,
}: {
  title: string;
  url: string;
  thumbSrc: string;
  fullSrc: string;
  visitLabel: string;
  zoomLabel: string;
  closeLabel: string;
}) {
  const [zoomTarget, setZoomTarget] = useState<ZoomTarget | null>(null);

  const handleSelect = () => {
    const isDesktop = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches;
    if (isDesktop) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      setZoomTarget({ title, src: fullSrc });
    }
  };

  return (
    <>
      <ProjectImageWithCursor title={title} imageSrc={thumbSrc} visitLabel={visitLabel} zoomLabel={zoomLabel} onSelect={handleSelect} />
      {zoomTarget && <ImageZoomLightbox target={zoomTarget} closeLabel={closeLabel} onClose={() => setZoomTarget(null)} />}
    </>
  );
}
