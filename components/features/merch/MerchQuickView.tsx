// Right-side Quick View drawer with fit-to-viewport image stage, thumbnail carousel, and accordion details.
"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IconX, IconArrowLeft, IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";
import type { Product, ProductImage } from "@/lib/merch/types";
import { formatMerchPrice } from "@/lib/merch/data";
import { FitImage } from "@/components/shared/ui/FitImage";
import { ZoomViewer } from "@/components/shared/ui/ZoomViewer";
import { Accordion, type AccordionItem } from "@/components/shared/ui/Accordion";
import { TOKENS } from "@/lib/tokens";

interface MerchQuickViewProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function MerchQuickView({
  product,
  isOpen,
  onClose,
  onPrev,
  onNext,
}: MerchQuickViewProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const stageTriggerRef = useRef<HTMLDivElement>(null);
  const [activeImageState, setActiveImageState] = useState<{ productId: string; index: number }>({
    productId: "",
    index: 0,
  });
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [colorOverride, setColorOverride] = useState<{ id: string; val: string }>({ id: "", val: "" });
  const [sizeOverride, setSizeOverride] = useState<{ id: string; val: string }>({ id: "", val: "" });

  const activeImageIndex =
    product && activeImageState.productId === product.id ? activeImageState.index : 0;

  const setActiveImageIndex = (idx: number) => {
    if (product) {
      setActiveImageState({ productId: product.id, index: idx });
    }
  };

  const selectedColor = product && colorOverride.id === product.id ? colorOverride.val : product?.colors?.[0]?.name || "";
  const selectedSize = product && sizeOverride.id === product.id ? sizeOverride.val : product?.sizes?.[0] || "";

  const images: ProductImage[] = product?.images?.length
    ? product.images
    : [
        {
          src: product?.image,
          width: 800,
          height: 1000,
          alt: product?.name || "Product image",
        },
      ];

  const currentImage = images[activeImageIndex] || images[0];

  // Keyboard navigation: Escape to close, ArrowLeft / ArrowRight to cycle products
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isZoomOpen) return; // Let zoom viewer handle its own keys

      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && onPrev) {
        e.preventDefault();
        onPrev();
      } else if (e.key === "ArrowRight" && onNext) {
        e.preventDefault();
        onNext();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext, isZoomOpen]);

  if (!isOpen || !product) return null;

  const accordionItems: AccordionItem[] = [
    {
      id: "details",
      title: "Technical Construction",
      content: (
        <ul className="space-y-1.5 list-disc list-inside text-sm text-white/70">
          {product.details.map((d, idx) => (
            <li key={idx}>{d}</li>
          ))}
        </ul>
      ),
    },
    ...(product.specs && product.specs.length > 0
      ? [
          {
            id: "specs",
            title: "Material Matrix",
            content: (
              <div className="border border-white/10 divide-y divide-white/10 font-mono text-xs my-2">
                {product.specs.map((s, idx) => (
                  <div key={idx} className="flex justify-between py-2 px-3">
                    <span className="text-white/40 uppercase">{s.label}</span>
                    <span className="text-white">{s.value}</span>
                  </div>
                ))}
              </div>
            ),
          },
        ]
      : []),
    {
      id: "shipping",
      title: "Logistics & Allocation",
      content: (
        <p className="text-sm text-white/70 leading-relaxed">
          {product.shipping ||
            "Dispatched from the central European logistics hub. Complimentary insured tracking on orders over $250."}
        </p>
      ),
    },
    {
      id: "care",
      title: "Maintenance Protocol",
      content: (
        <p className="text-sm text-white/70 leading-relaxed">
          {product.care ||
            "Wipe clean with a damp microfiber cloth. Avoid solvent exposure on technical membranes."}
        </p>
      ),
    },
  ];

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} Details`}
        className="fixed inset-0 z-50 flex justify-end"
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity"
          onClick={onClose}
        />

        {/* Slide-out Drawer Panel */}
        <div
          ref={drawerRef}
          tabIndex={-1}
          className="relative z-10 w-full max-w-xl h-full bg-neutral-950 text-white border-l border-white/10 shadow-2xl flex flex-col justify-between overflow-y-auto outline-none"
        >
          {/* Header Bar with Next/Prev and Close */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 sticky top-0 bg-neutral-950 z-20">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                disabled={!onPrev}
                aria-label="Previous product"
                className="p-2 text-white/60 hover:text-white disabled:opacity-20 transition-colors rounded-full focus-visible:outline-2 focus-visible:outline-[#93c5fd]"
              >
                <IconArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={onNext}
                disabled={!onNext}
                aria-label="Next product"
                className="p-2 text-white/60 hover:text-white disabled:opacity-20 transition-colors rounded-full focus-visible:outline-2 focus-visible:outline-[#93c5fd]"
              >
                <IconArrowRight size={18} />
              </button>
            </div>

            <span className="font-mono text-xs uppercase tracking-widest text-white/40">
              {product.category}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="p-2 text-white/60 hover:text-white transition-colors rounded-full focus-visible:outline-2 focus-visible:outline-[#93c5fd]"
            >
              <IconX size={20} />
            </button>
          </div>

          {/* Content Body */}
          <div className="p-6 sm:p-8 space-y-8 flex-1">
            {/* Fit-to-viewport Image Stage */}
            <div className="flex flex-col w-full space-y-3">
              <div
                ref={stageTriggerRef}
                style={{ height: "clamp(280px, 46svh, 480px)" }}
                className="w-full relative"
              >
                <FitImage
                  src={currentImage?.src}
                  alt={currentImage?.alt || product.name}
                  width={currentImage?.width || 800}
                  height={currentImage?.height || 1000}
                  tone="dark"
                  priority
                  onClick={() => setIsZoomOpen(true)}
                  crossfadeKey={`qv-${product.id}-${activeImageIndex}`}
                  className="w-full h-full"
                />
              </div>

              {/* Thumbnails below stage */}
              {images.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Product thumbnails"
                  className="flex items-center gap-2 pt-1 overflow-x-auto no-scrollbar"
                >
                  {images.slice(0, 5).map((img, i) => {
                    const isSelected = i === activeImageIndex;
                    return (
                      <button
                        key={i}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={`View image ${i + 1}`}
                        onClick={() => setActiveImageIndex(i)}
                        style={{ borderRadius: TOKENS.radiusPortrait }}
                        className={`relative w-12 h-12 bg-white/5 shrink-0 overflow-hidden p-1 flex items-center justify-center cursor-pointer transition-all outline-none ${
                          isSelected
                            ? "ring-1 ring-[#93c5fd] bg-white/10"
                            : "opacity-60 hover:opacity-100"
                        }`}
                      >
                        {img.src ? (
                          <div className="relative w-full h-full">
                            <Image
                              src={img.src}
                              alt={img.alt}
                              fill
                              sizes="48px"
                              className="object-contain pointer-events-none select-none"
                            />
                          </div>
                        ) : (
                          <div
                            style={{ aspectRatio: `${img.width} / ${img.height}` }}
                            className="w-full h-full bg-white/10 rounded"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Title & Metadata */}
            <div className="space-y-3 pb-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#93c5fd]">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="text-[11px] font-mono uppercase tracking-widest text-white/60">
                    {product.badge}
                  </span>
                )}
              </div>

              <h2
                className="font-sans font-medium tracking-tight text-white leading-tight"
                style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}
              >
                {product.name}
              </h2>

              <div className="font-mono text-xl text-white font-semibold pt-1">
                {product.available ? formatMerchPrice(product.price) : "Sold out"}
              </div>

              <p className="text-white/70 text-sm sm:text-base leading-relaxed pt-2">
                {product.description}
              </p>
            </div>

            {/* Color Selector */}
            {product.colors && product.colors.length > 0 && (
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-white/50 uppercase tracking-widest">Colorway</span>
                  <span className="text-white font-medium">{selectedColor}</span>
                </div>
                <div className="flex items-center gap-3">
                  {product.colors.map((color) => {
                    const isSelected = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => {
                          setColorOverride({ id: product.id, val: color.name });
                          const matchingImgIdx = images.findIndex((img) => img.color === color.name);
                          if (matchingImgIdx !== -1) setActiveImageIndex(matchingImgIdx);
                        }}
                        aria-label={`Select ${color.name}`}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                          isSelected
                            ? "ring-2 ring-[#93c5fd] ring-offset-2 ring-offset-neutral-950 scale-105"
                            : "hover:scale-105 opacity-80 hover:opacity-100"
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-white/50 uppercase tracking-widest">Dimension</span>
                  <span className="text-white font-medium">{selectedSize}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSizeOverride({ id: product.id, val: size })}
                        className={`h-10 px-4 rounded border font-mono text-xs transition-colors cursor-pointer ${
                          isSelected
                            ? "border-[#93c5fd] bg-white/10 text-white font-semibold"
                            : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Technical Accordion */}
            <div className="pt-2">
              <Accordion items={accordionItems} />
            </div>
          </div>

          {/* Sticky Bottom Actions */}
          <div className="p-6 border-t border-white/10 bg-neutral-950 sticky bottom-0 z-20">
            {product.available && product.href ? (
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-14 bg-white text-neutral-950 hover:bg-neutral-200 transition-colors font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 rounded focus-visible:outline-2 focus-visible:outline-[#93c5fd]"
                style={{ borderRadius: TOKENS.radiusPortrait }}
              >
                <span>Buy</span>
                <IconArrowUpRight size={16} />
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="w-full h-14 bg-white/10 text-white/40 font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center rounded cursor-not-allowed"
                style={{ borderRadius: TOKENS.radiusPortrait }}
              >
                Sold out
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Full-Screen Zoom Viewer */}
      <ZoomViewer
        isOpen={isZoomOpen}
        onClose={() => setIsZoomOpen(false)}
        images={images}
        initialIndex={activeImageIndex}
        triggerRef={stageTriggerRef}
      />
    </>
  );
}

export default MerchQuickView;
