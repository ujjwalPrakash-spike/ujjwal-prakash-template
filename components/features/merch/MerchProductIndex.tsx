// Product index supporting List (fit-to-viewport sticky preview + keyboard nav) and Grid modes.
"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Product, ProductImage } from "@/lib/merch/types";
import { formatMerchPrice } from "@/lib/merch/data";
import { FitImage } from "@/components/shared/ui/FitImage";
import { ZoomViewer } from "@/components/shared/ui/ZoomViewer";
import { Section } from "@/components/shared/layout/Section";
import { ChapterHeader } from "@/components/shared/layout/ChapterHeader";
import { EmptyResults } from "@/components/directory/EmptyResults";
import { TOKENS, STICKY_OFFSET_MERCH } from "@/lib/tokens";

interface MerchProductIndexProps {
  products: Product[];
  viewMode?: "list" | "grid";
  onSelectProduct: (product: Product) => void;
  onClearFilters?: () => void;
}

export function MerchProductIndex({
  products,
  viewMode = "list",
  onSelectProduct,
  onClearFilters,
}: MerchProductIndexProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeImageKey, setActiveImageKey] = useState<{ productIdx: number; imageIdx: number }>({
    productIdx: 0,
    imageIdx: 0,
  });
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const stageTriggerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const safeActiveIndex = activeIndex < products.length ? activeIndex : 0;
  const activeImageIndex = activeImageKey.productIdx === safeActiveIndex ? activeImageKey.imageIdx : 0;
  const setActiveImageIndex = (idx: number) => {
    setActiveImageKey({ productIdx: safeActiveIndex, imageIdx: idx });
  };

  const activeProduct = products[safeActiveIndex] ?? products[0];
  const activeProductImages: ProductImage[] = activeProduct?.images?.length
    ? activeProduct.images
    : [
        {
          src: activeProduct?.image,
          width: 800,
          height: 1000,
          alt: activeProduct?.name || "Product image",
        },
      ];
  const currentStageImage = activeProductImages[activeImageIndex] || activeProductImages[0];

  // Keyboard navigation for List view (Arrow Up/Down moves active row, Enter opens Quick View)
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Don't intercept if user is typing in input or select
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "select" || tag === "textarea") return;

      if (viewMode === "list" && products.length > 0) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setActiveIndex((prev) => (prev < products.length - 1 ? prev + 1 : 0));
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setActiveIndex((prev) => (prev > 0 ? prev - 1 : products.length - 1));
        } else if (e.key === "Enter" && activeProduct) {
          // If focus is not already on a specific button, open Quick View
          if ((e.target as HTMLElement)?.getAttribute("role") !== "button") {
            e.preventDefault();
            onSelectProduct(activeProduct);
          }
        }
      }
    },
    [viewMode, products, activeProduct, onSelectProduct]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <Section id="catalogue" surface="dark" className="overflow-visible scroll-mt-[136px]">
      <ChapterHeader
        index="01"
        title="Catalogue"
        count={`${products.length} items`}
        tone="dark"
        lead="Technical outerwear, trackside carry systems, and numbered objects. Select any item for complete specifications."
      />

      {products.length === 0 ? (
        <EmptyResults
          message="No catalogue objects matching your criteria."
          onClear={onClearFilters}
        />
      ) : viewMode === "grid" ? (
        /* ================= GRID VIEW ================= */
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 w-full">
          {products.map((product, idx) => {
            const isSoldOut = !product.available;
            const primaryImage = product.images?.[0];
            const staggerDelay = shouldReduceMotion ? 0 : Math.min(idx * 0.05, 0.4);

            return (
              <motion.div
                key={product.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: staggerDelay, ease: TOKENS.ease }}
                className="group flex flex-col"
              >
                {/* 4:5 Tonal Tile with object-contain */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProduct(product)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProduct(product);
                    }
                  }}
                  aria-label={`${product.name}, ${formatMerchPrice(product.price)}`}
                  style={{
                    borderRadius: TOKENS.radiusPortrait,
                    padding: "clamp(16px, 2.5vw, 32px)",
                  }}
                  className="relative w-full aspect-[4/5] bg-white/5 overflow-hidden flex items-center justify-center cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 transition-colors duration-300 group-hover:bg-white/[0.08]"
                >
                  {/* Centered Product Image */}
                  <div className="relative w-full h-full flex items-center justify-center">
                    {primaryImage?.src ? (
                      <Image
                        src={primaryImage.src}
                        alt={primaryImage.alt || product.name}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 400px"
                        className={`object-contain transition-transform duration-500 ease-out select-none pointer-events-none ${
                          shouldReduceMotion ? "" : "group-hover:scale-[1.04]"
                        }`}
                      />
                    ) : (
                      <div
                        style={{
                          aspectRatio: `${primaryImage?.width || 800} / ${primaryImage?.height || 1000}`,
                          maxHeight: "100%",
                          maxWidth: "100%",
                        }}
                        className="w-full h-full rounded-md bg-white/[0.08]"
                      />
                    )}
                  </div>

                  {/* "Quick view" overlay pill: fades in on hover (always visible on touch) */}
                  <div className="absolute bottom-3 sm:bottom-4 inset-x-4 flex justify-center opacity-0 group-hover:opacity-100 max-lg:opacity-100 transition-opacity duration-200 pointer-events-none">
                    <span className="bg-neutral-950/85 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full font-mono text-[11px] text-white uppercase tracking-wider">
                      Quick view
                    </span>
                  </div>

                  {/* Optional Badge */}
                  {product.badge && (
                    <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                      <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-white/70 bg-black/40 px-2 py-0.5 rounded">
                        {product.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Metadata Row under tile */}
                <div className="mt-3 sm:mt-4 flex flex-col space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3
                      className={`font-sans font-medium text-base sm:text-lg leading-snug line-clamp-2 transition-colors ${
                        isSoldOut ? "text-white/75" : "text-white group-hover:text-white/90"
                      }`}
                    >
                      {product.name}
                    </h3>

                    <span className="font-mono text-sm sm:text-base text-right shrink-0">
                      {isSoldOut ? (
                        <span className="text-white/55 text-xs uppercase tracking-wider">
                          Sold out
                        </span>
                      ) : (
                        <span className="text-white/80">{formatMerchPrice(product.price)}</span>
                      )}
                    </span>
                  </div>

                  <span className="text-[12px] sm:text-[13px] font-sans text-white/40 capitalize">
                    {product.category}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* ================= LIST VIEW (Rows + Fit-to-Viewport Sticky Preview) ================= */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start w-full">
          {/* Left Column (Cols 1-6): Product Rows */}
          <div className="lg:col-span-6 flex flex-col w-full">
            {products.map((product, idx) => {
              const isCurrent = idx === activeIndex;
              const isSoldOut = !product.available;

              return (
                <div
                  key={product.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full transition-opacity duration-200 ${
                    isCurrent ? "opacity-100" : "opacity-55 hover:opacity-100"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      onSelectProduct(product);
                    }}
                    onFocus={() => setActiveIndex(idx)}
                    aria-label={`${product.name}, ${formatMerchPrice(product.price)}`}
                    className="w-full text-left py-[clamp(20px,3.2vh,34px)] border-b border-white/10 flex items-center justify-between group outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd] rounded-sm cursor-pointer"
                  >
                    <div className="flex items-center gap-4 sm:gap-6 flex-1 min-w-0 pr-4">
                      {/* Mobile thumbnail (hidden on desktop) */}
                      <div className="lg:hidden w-16 h-16 sm:w-20 sm:h-20 shrink-0 bg-white/5 rounded-lg p-2 overflow-hidden flex items-center justify-center">
                        {product.images?.[0]?.src ? (
                          <div className="relative w-full h-full">
                            <Image
                              src={product.images[0].src}
                              alt={product.images[0].alt}
                              fill
                              sizes="80px"
                              className="object-contain"
                            />
                          </div>
                        ) : (
                          <div className="w-full h-full bg-white/10 rounded" />
                        )}
                      </div>

                      {/* Mono Index Number */}
                      <span className="font-mono text-xs sm:text-sm text-white/40 shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      {/* Name with wrapping (never truncated with ...) */}
                      <div className="flex flex-col min-w-0">
                        <span
                          className={`font-sans font-medium tracking-[-0.02em] leading-snug line-clamp-2 transition-transform duration-300 ${
                            isSoldOut
                              ? "text-white/75"
                              : "text-white group-hover:translate-x-2"
                          }`}
                          style={{ fontSize: "clamp(1.5rem, 3.2vw, 3rem)" }}
                        >
                          {product.name}
                        </span>

                        {product.badge && (
                          <span className="inline-block mt-1 font-mono text-[11px] uppercase tracking-wider text-white/60">
                            {product.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Right: Price or Sold Out */}
                    <div className="font-mono text-sm sm:text-base text-right shrink-0">
                      {isSoldOut ? (
                        <span className="text-white/55 uppercase tracking-wider text-xs">
                          Sold out
                        </span>
                      ) : (
                        <span className={isCurrent ? "text-white font-semibold" : "text-white/70"}>
                          {formatMerchPrice(product.price)}
                        </span>
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right Column (Cols 7-12): Fit-to-Viewport Sticky Preview Panel (Desktop Only) */}
          {activeProduct && (
            <div
              className="hidden lg:flex lg:col-span-6 sticky z-10 flex-col"
              style={{
                top: `${STICKY_OFFSET_MERCH}px`,
                height: `calc(100svh - ${STICKY_OFFSET_MERCH}px - 24px)`,
                minHeight: "360px",
                maxHeight: "820px",
              }}
            >
              {/* Header Info: Position Counter */}
              <div className="flex items-center justify-between pb-2 shrink-0">
                <span className="font-mono text-xs uppercase tracking-widest text-white/40">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(products.length).padStart(2, "0")}
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-[#93c5fd]">
                  {activeProduct.category}
                </span>
              </div>

              {/* Central Fit-to-Viewport Image Stage (fills remaining flex height) */}
              <div ref={stageTriggerRef} className="flex-1 min-h-0 w-full relative">
                <FitImage
                  src={currentStageImage?.src}
                  alt={currentStageImage?.alt || activeProduct.name}
                  width={currentStageImage?.width || 800}
                  height={currentStageImage?.height || 1000}
                  tone="dark"
                  priority
                  onClick={() => setIsZoomOpen(true)}
                  crossfadeKey={`${activeProduct.id}-${activeImageIndex}`}
                  className="w-full h-full"
                />
              </div>

              {/* Thumbnails Row (if > 1 image) */}
              {activeProductImages.length > 1 && (
                <div
                  role="tablist"
                  aria-label="Product image thumbnails"
                  className="flex items-center gap-2 pt-3 shrink-0 overflow-x-auto no-scrollbar"
                >
                  {activeProductImages.slice(0, 5).map((img, i) => {
                    const isSelected = i === activeImageIndex;
                    return (
                      <button
                        key={i}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={`Show image ${i + 1} of ${activeProduct.name}`}
                        onClick={() => setActiveImageIndex(i)}
                        onMouseEnter={() => setActiveImageIndex(i)}
                        onFocus={() => setActiveImageIndex(i)}
                        style={{ borderRadius: TOKENS.radiusPortrait }}
                        className={`relative w-14 h-14 bg-white/5 shrink-0 overflow-hidden p-1.5 flex items-center justify-center cursor-pointer transition-all outline-none ${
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
                              sizes="56px"
                              className="object-contain select-none pointer-events-none"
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

              {/* Fixed-Height Caption Row under stage */}
              <div className="pt-3 border-t border-white/10 mt-3 flex items-start justify-between gap-4 shrink-0">
                <div className="flex flex-col min-w-0">
                  <h4 className="font-sans font-medium text-[17px] text-white leading-tight line-clamp-2">
                    {activeProduct.name}
                  </h4>
                  <span className="text-[13px] font-sans text-white/50 capitalize mt-0.5">
                    {activeProduct.category} {activeProduct.badge ? `· ${activeProduct.badge}` : ""}
                  </span>
                </div>

                <div className="font-mono text-base text-white font-medium shrink-0">
                  {activeProduct.available ? formatMerchPrice(activeProduct.price) : "Sold out"}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Full-Screen Zoom Viewer */}
      {activeProduct && (
        <ZoomViewer
          isOpen={isZoomOpen}
          onClose={() => setIsZoomOpen(false)}
          images={activeProductImages}
          initialIndex={activeImageIndex}
          triggerRef={stageTriggerRef}
        />
      )}
    </Section>
  );
}

export default MerchProductIndex;
