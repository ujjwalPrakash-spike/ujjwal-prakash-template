// Featured focal section on light surface with fit-to-viewport image stage, thumbnail swatches, and zoom viewer.
"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { IconArrowUpRight } from "@tabler/icons-react";
import type { Product, ProductImage } from "@/lib/merch/types";
import { formatMerchPrice } from "@/lib/merch/data";
import { Section } from "@/components/shared/layout/Section";
import { FitImage } from "@/components/shared/ui/FitImage";
import { ZoomViewer } from "@/components/shared/ui/ZoomViewer";
import { TOKENS, STICKY_OFFSET_MERCH } from "@/lib/tokens";

interface MerchFeaturedProps {
  product: Product;
  onOpenQuickView: (product: Product) => void;
}

export function MerchFeatured({ product, onOpenQuickView }: MerchFeaturedProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const stageTriggerRef = useRef<HTMLDivElement>(null);

  const images: ProductImage[] = product.images?.length
    ? product.images
    : [
        {
          src: product.image,
          width: 800,
          height: 1000,
          alt: product.name,
        },
      ];

  const currentImage = images[activeImageIndex] || images[0];

  return (
    <Section id="featured" surface="light">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
        {/* Cols 1-7: Fit-to-viewport Image Stage */}
        <div className="lg:col-span-7 flex flex-col w-full">
          <div
            ref={stageTriggerRef}
            style={{
              height: `clamp(360px, calc(100svh - ${STICKY_OFFSET_MERCH}px - 48px), 860px)`,
            }}
            className="w-full relative"
          >
            <FitImage
              src={currentImage?.src}
              alt={currentImage?.alt || product.name}
              width={currentImage?.width || 800}
              height={currentImage?.height || 1000}
              tone="light"
              priority
              onClick={() => setIsZoomOpen(true)}
              crossfadeKey={`featured-${activeImageIndex}`}
              className="w-full h-full shadow-sm"
            />
          </div>

          {/* Thumbnails below stage */}
          {images.length > 1 && (
            <div
              role="tablist"
              aria-label="Featured product images"
              className="flex items-center gap-2.5 pt-4 overflow-x-auto no-scrollbar"
            >
              {images.slice(0, 5).map((img, i) => {
                const isSelected = i === activeImageIndex;
                return (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`View image ${i + 1} of ${product.name}`}
                    onClick={() => setActiveImageIndex(i)}
                    onMouseEnter={() => setActiveImageIndex(i)}
                    onFocus={() => setActiveImageIndex(i)}
                    style={{ borderRadius: TOKENS.radiusPortrait }}
                    className={`relative w-14 h-14 bg-neutral-100 shrink-0 overflow-hidden p-1.5 flex items-center justify-center cursor-pointer transition-all outline-none ${
                      isSelected
                        ? "ring-2 ring-neutral-950 bg-neutral-200"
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
                        className="w-full h-full bg-neutral-950/10 rounded"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Color Swatches (if available) */}
          {product.colors && product.colors.length > 1 && (
            <div className="flex items-center gap-2 pt-3">
              <span className="font-mono text-xs text-neutral-500 uppercase tracking-wider mr-1">
                Color:
              </span>
              {product.colors.map((color, idx) => {
                const matchingImgIndex = images.findIndex((img) => img.color === color.name);
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Color option: ${color.name}`}
                    onClick={() => {
                      if (matchingImgIndex !== -1) setActiveImageIndex(matchingImgIndex);
                    }}
                    className="w-5 h-5 rounded-full border border-neutral-950/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 transition-transform hover:scale-110"
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Cols 8-12: Bottom-aligned text, price, and actions */}
        <div className="lg:col-span-5 flex flex-col justify-end space-y-6 lg:pb-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.16em] text-neutral-500 block mb-3">
              FEATURED ALLOCATION
            </span>
            <h2
              className="font-sans font-medium tracking-tight text-neutral-950 leading-[0.95]"
              style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
            >
              {product.name}
            </h2>
            <div className="mt-4 font-mono text-xl text-neutral-950 font-semibold">
              {formatMerchPrice(product.price)}
            </div>
          </div>

          <p className="text-neutral-700 text-base sm:text-lg leading-relaxed font-sans max-w-[54ch]">
            {product.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            {product.available && product.href ? (
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-7 bg-neutral-950 text-white hover:bg-neutral-800 transition-colors font-mono text-xs uppercase tracking-widest font-medium inline-flex items-center justify-center gap-2 rounded focus-visible:outline-2 focus-visible:outline-neutral-950"
                style={{ borderRadius: TOKENS.radiusPortrait }}
              >
                <span>Buy</span>
                <IconArrowUpRight size={15} />
              </a>
            ) : null}

            <button
              type="button"
              onClick={() => onOpenQuickView(product)}
              className="h-12 px-7 border border-neutral-950/20 text-neutral-950 hover:border-neutral-950 transition-colors font-mono text-xs uppercase tracking-widest inline-flex items-center justify-center rounded cursor-pointer focus-visible:outline-2 focus-visible:outline-neutral-950"
              style={{ borderRadius: TOKENS.radiusPortrait }}
            >
              View details
            </button>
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
    </Section>
  );
}

export default MerchFeatured;
