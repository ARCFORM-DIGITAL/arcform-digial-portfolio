"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { ProductImage } from "@/components/vanta-product-image";
import { useVantaCart } from "@/components/vanta-store-shell";
import { type VantaColor, type VantaProduct, formatZar } from "@/lib/demo-project-data";

export default function VantaProductDetail({ product }: { product: VantaProduct }) {
  const [selectedSize, setSelectedSize] = useState("");
  const [sizeError, setSizeError] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState<VantaColor>(product.colors[0]);
  const { addToCart, openCart } = useVantaCart();

  function handleAdd() {
    if (!selectedSize) {
      setSizeError("Choose a size to add this piece to your bag.");
      return;
    }
    setSizeError("");
    addToCart(product.slug, selectedSize, selectedColor.name);
    openCart();
  }

  return (
    <main className="vanta-detail" id="vanta-main">
      <nav aria-label="Breadcrumb" className="vanta-breadcrumb">
        <Link href="/projects/vanta">Shop</Link>
        <span aria-hidden="true">/</span>
        <span>{product.name}</span>
      </nav>
      <div className="vanta-detail__layout">
        <div className="vanta-detail__visual">
          <div className="vanta-detail__image-stage">
            <ProductImage
              imageIndex={selectedImage}
              priority
              product={product}
              color={selectedColor}
              sizes="(max-width: 720px) 100vw, (max-width: 1100px) 55vw, 52vw"
            />
            <span className="vanta-detail__visual-label">
              VANTA / {selectedColor.name.toUpperCase()} COLOUR PREVIEW
            </span>
          </div>
          <div
            aria-label={`${product.name} product images`}
            className="vanta-detail__gallery"
            role="group"
          >
            {product.images.map((image, index) => (
              <button
                aria-label={`View image ${index + 1} of ${product.name}`}
                aria-pressed={selectedImage === index}
                className={selectedImage === index ? "is-selected" : ""}
                key={image.src}
                onClick={() => {
                  setSelectedImage(index);
                  const matchingColor = product.colors.find((color) => color.imageIndex === index);
                  if (matchingColor) setSelectedColor(matchingColor);
                }}
                type="button"
              >
                <Image alt="" fill sizes="72px" src={image.src} />
              </button>
            ))}
          </div>
        </div>
        <section aria-labelledby="vanta-product-title" className="vanta-detail__info">
          <p className="demo-eyebrow">{product.category.toUpperCase()} · CONCEPT STYLE</p>
          <h1 id="vanta-product-title">{product.name}</h1>
          <p className="vanta-detail__price">{formatZar(product.price)}</p>
          <p className="vanta-detail__description">{product.description}</p>
          <p className="vanta-detail__colour">{product.note}</p>

          <fieldset className="vanta-color-selector">
            <legend>
              Colour <span>{selectedColor.name}</span>
            </legend>
            <div>
              {product.colors.map((color) => (
                <button
                  aria-label={`Select ${color.name} colour`}
                  aria-pressed={selectedColor.name === color.name}
                  className={selectedColor.name === color.name ? "is-selected" : ""}
                  key={color.name}
                  onClick={() => {
                    setSelectedColor(color);
                    setSelectedImage(color.imageIndex ?? 0);
                  }}
                  title={color.name}
                  type="button"
                >
                  <span aria-hidden="true" style={{ backgroundColor: color.hex }} />
                </button>
              ))}
            </div>
            <p className="vanta-color-selector__note">
              Digital colour preview on illustrative photography.
            </p>
          </fieldset>

          <fieldset className="vanta-size-selector">
            <legend>Choose a size <span>Size guide · sample fit</span></legend>
            <div>
              {product.sizes.map((size) => (
                <button
                  aria-pressed={selectedSize === size}
                  className={selectedSize === size ? "is-selected" : ""}
                  key={size}
                  onClick={() => {
                    setSelectedSize(size);
                    setSizeError("");
                  }}
                  type="button"
                >
                  {size}
                </button>
              ))}
            </div>
            {sizeError && <p className="vanta-size-selector__error" role="alert">{sizeError}</p>}
          </fieldset>

          <button
            className="vanta-button vanta-button--dark vanta-detail__add"
            onClick={handleAdd}
            type="button"
          >
            Add to bag <span>{formatZar(product.price)}</span>
          </button>

          <div className="vanta-detail__accordion">
            <details>
              <summary>Details & care <span aria-hidden="true">+</span></summary>
              <p>{product.description} Sample materials and product details for this fictional store.</p>
            </details>
            <details>
              <summary>Delivery & returns <span aria-hidden="true">+</span></summary>
              <p>
                This demo uses a sample delivery estimate at checkout. No order
                is processed and no item will be shipped.
              </p>
            </details>
          </div>
          <p className="vanta-detail__demo-note">
            Illustrative photography with digital VANTA marks. Fictional concept only; no products are sold.
          </p>
        </section>
      </div>
    </main>
  );
}
