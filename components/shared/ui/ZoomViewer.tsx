// Accessible full-screen image zoom viewer with 1x-3x wheel/pinch zoom, drag-to-pan, and keyboard nav.
"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { IconX, IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import type { ProductImage } from "@/lib/merch/types";

export interface ZoomViewerProps {
  isOpen: boolean;
  onClose: () => void;
  images: ProductImage[];
  initialIndex?: number;
  triggerRef?: React.RefObject<HTMLElement | null>;
}

export function ZoomViewer({
  isOpen,
  onClose,
  images,
  initialIndex = 0,
  triggerRef,
}: ZoomViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const currentImage = images[currentIndex] || images[0];
  const totalImages = images.length;

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : totalImages - 1));
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [totalImages]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < totalImages - 1 ? prev + 1 : 0));
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [totalImages]);

  // Double click toggles between 1x and 2x
  const handleDoubleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (zoom > 1.2) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
    } else {
      setZoom(2);
    }
  };

  // Wheel zoom handling
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((prev) => {
      const next = Math.min(3, Math.max(1, prev - e.deltaY * 0.003));
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  // Drag-to-pan handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    if (zoom <= 1) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || zoom <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.panX + dx,
      y: dragStartRef.current.panY + dy,
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignored if capture already lost
    }
  };

  // Focus trap, scroll lock, and keyboard controls
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus close button on open
    setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "Tab") {
        // Simple focus trap inside container
        const focusables = containerRef.current?.querySelectorAll<HTMLElement>(
          'button, [tabindex="0"], a'
        );
        if (!focusables || focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const triggerEl = triggerRef?.current;

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      // Return focus to trigger element
      triggerEl?.focus();
    };
  }, [isOpen, onClose, handlePrev, handleNext, triggerRef]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-label="High-resolution image zoom viewer"
        className="fixed inset-0 z-[200] flex items-center justify-center bg-black/92 backdrop-blur-md select-none touch-none"
      >
        {/* Top Control Bar: Counter & Close */}
        <div className="absolute top-0 inset-x-0 h-16 px-6 flex items-center justify-between z-20 pointer-events-auto">
          <span className="font-mono text-xs uppercase tracking-widest text-white/60">
            {String(currentIndex + 1).padStart(2, "0")} / {String(totalImages).padStart(2, "0")}
          </span>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close zoom viewer"
            className="p-2.5 text-white/70 hover:text-white transition-colors rounded-full focus-visible:outline-2 focus-visible:outline-accent-signal"
          >
            <IconX size={24} />
          </button>
        </div>

        {/* Previous Button */}
        {totalImages > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous image"
            className="absolute left-4 sm:left-6 z-20 p-3 text-white/60 hover:text-white transition-colors rounded-full bg-white/5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-accent-signal"
          >
            <IconChevronLeft size={24} />
          </button>
        )}

        {/* Next Button */}
        {totalImages > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next image"
            className="absolute right-4 sm:right-6 z-20 p-3 text-white/60 hover:text-white transition-colors rounded-full bg-white/5 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-accent-signal"
          >
            <IconChevronRight size={24} />
          </button>
        )}

        {/* Central Stage: 90vw x 90vh max, wheel/pinch zoom, double-click toggle, drag-to-pan */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onWheel={handleWheel}
          onDoubleClick={handleDoubleClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            cursor: zoom > 1 ? (isDragging ? "grabbing" : "grab") : "zoom-in",
          }}
          className="relative w-[90vw] h-[85vh] max-w-[1400px] flex items-center justify-center overflow-hidden"
        >
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transition: isDragging ? "none" : "transform 150ms ease-out",
            }}
            className="relative w-full h-full flex items-center justify-center will-change-transform"
          >
            {currentImage?.src ? (
              <Image
                src={currentImage.src}
                alt={currentImage.alt}
                fill
                priority
                sizes="90vw"
                className="object-contain pointer-events-none select-none"
              />
            ) : (
              <div
                style={{
                  aspectRatio: `${currentImage?.width || 800} / ${currentImage?.height || 1000}`,
                  maxHeight: "90%",
                  maxWidth: "90%",
                }}
                className="w-full h-full rounded-xl bg-white/[0.08]"
              />
            )}
          </div>
        </motion.div>

        {/* Bottom Helper Bar */}
        <div className="absolute bottom-4 inset-x-0 text-center pointer-events-none">
          <span className="font-mono text-[11px] uppercase tracking-wider text-white/40">
            {zoom > 1 ? "Drag to pan · Double-click to reset" : "Scroll or double-click to zoom"}
          </span>
        </div>
      </div>
    </AnimatePresence>
  );
}

export default ZoomViewer;
