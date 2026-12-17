import Image from "next/image";
import { useId } from "react";
import type { VantaColor, VantaProduct } from "@/lib/demo-project-data";

type VantaProductImageProps = {
  product: VantaProduct;
  imageIndex?: number;
  sizes?: string;
  priority?: boolean;
  color?: VantaColor;
  decorative?: boolean;
};

export function ProductImage({
  product,
  imageIndex = 0,
  sizes = "(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw",
  priority = false,
  color,
  decorative = false,
}: VantaProductImageProps) {
  const filterId = `vanta-color-${useId().replace(/:/g, "")}`;
  const image = product.images[color?.imageIndex ?? imageIndex] ?? product.images[0];
  const threshold = color?.threshold ?? 0.3;
  const maskFloor = color?.maskFloor ?? 0;
  const maskRange = threshold - maskFloor;

  return (
    <div className="vanta-product-art">
      {color?.tint && (
        <svg aria-hidden="true" className="vanta-product-art__filter-defs" width="0" height="0">
          <defs>
            <filter
              colorInterpolationFilters="sRGB"
              height="120%"
              id={filterId}
              width="120%"
              x="-10%"
              y="-10%"
            >
              <feColorMatrix
                in="SourceGraphic"
                result="luminance"
                type="matrix"
                values={`0 0 0 0 0
                  0 0 0 0 0
                  0 0 0 0 0
                  0.2126 0.7152 0.0722 0 0`}
              />
              <feComponentTransfer in="luminance" result="garment-mask">
                <feFuncA
                  intercept={String(threshold / maskRange)}
                  slope={String(-1 / maskRange)}
                  type="linear"
                />
              </feComponentTransfer>
              <feFlood floodColor={color.tint} result="color-tint" />
              <feComposite in="color-tint" in2="garment-mask" operator="in" result="masked-tint" />
              <feBlend
                in="SourceGraphic"
                in2="masked-tint"
                mode={color.blend ?? "screen"}
              />
            </filter>
          </defs>
        </svg>
      )}
      <Image
        alt={
          decorative
            ? ""
            : color?.tint
              ? `${image.alt} Digital ${color.name.toLowerCase()} colour preview.`
              : image.alt
        }
        className="vanta-product-art__image"
        fill
        loading={priority ? "eager" : "lazy"}
        sizes={sizes}
        src={image.src}
        style={color?.tint ? { filter: `url(#${filterId})` } : undefined}
      />
      {!decorative && image.brandMark && (
        <span
          aria-hidden="true"
          className={`vanta-product-art__brand-mark vanta-product-art__brand-mark--${image.brandMark.tone}`}
          style={{
            left: `${image.brandMark.x}%`,
            top: `${image.brandMark.y}%`,
          }}
        >
          V
        </span>
      )}
      {!decorative && (
        <span aria-hidden="true" className="vanta-product-art__label">
          VANTA / {product.category.toUpperCase()}
        </span>
      )}
    </div>
  );
}
