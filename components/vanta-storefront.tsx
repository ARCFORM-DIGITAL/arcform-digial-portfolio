"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductImage } from "@/components/vanta-product-image";
import { useVantaCart } from "@/components/vanta-store-shell";
import {
  type VantaCategory,
  formatZar,
  vantaProducts,
} from "@/lib/demo-project-data";

const categories: Array<VantaCategory | "All pieces"> = [
  "All pieces",
  "Tops",
  "Outerwear",
  "Bottoms",
  "Accessories",
];

export default function VantaStorefront() {
  const [activeCategory, setActiveCategory] = useState<VantaCategory | "All pieces">("All pieces");
  const { addToCart, openCart } = useVantaCart();
  const visibleProducts = useMemo(
    () =>
      activeCategory === "All pieces"
        ? vantaProducts
        : vantaProducts.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  function addProduct(slug: string, size: string) {
    const product = vantaProducts.find((entry) => entry.slug === slug);
    if (!product) {
      throw new Error(`Unknown VANTA product: ${slug}`);
    }
    addToCart(slug, size, product.colors[0].name);
    openCart();
  }

  return (
    <main id="vanta-main">
      <section aria-labelledby="vanta-hero-title" className="vanta-hero">
        <div className="vanta-hero__copy">
          <p className="demo-eyebrow">VANTA / CAPSULE 01</p>
          <h1 id="vanta-hero-title">
            Everyday
            <br />
            <span>uniform.</span>
          </h1>
          <p>
            Relaxed shapes, tonal layers and considered essentials come
            together in one imagined streetwear collection.
          </p>
          <div className="vanta-hero__actions">
            <a className="vanta-button vanta-button--dark" href="#shop">
              Shop the collection <span aria-hidden="true">↗</span>
            </a>
            <a className="vanta-hero__secondary" href="#about-vanta">
              The VANTA concept <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="vanta-hero__meta">
            <span><strong>06</strong> concept styles</span>
            <span>Sample prices in ZAR</span>
          </div>
        </div>
        <div className="vanta-hero__art">
          <ProductImage
            imageIndex={0}
            priority
            product={vantaProducts[3]}
            sizes="(max-width: 720px) 100vw, 55vw"
          />
          <Link
            aria-label={`View ${vantaProducts[0].name}`}
            className="vanta-hero__inset"
            href={`/projects/vanta/products/${vantaProducts[0].slug}`}
          >
            <ProductImage product={vantaProducts[0]} sizes="(max-width: 720px) 32vw, 18vw" />
            <span>01 / THE ESSENTIAL TEE</span>
          </Link>
          <span aria-hidden="true" className="vanta-hero__stamp">V<br />01</span>
          <div className="vanta-hero__art-label">
            <span>04 / THE SIGNATURE ZIP HOODIE</span>
            <strong>{formatZar(vantaProducts[3].price)}</strong>
          </div>
        </div>
      </section>

      <section aria-labelledby="vanta-shop-title" className="vanta-shop" id="shop">
        <div className="vanta-shop__heading">
          <div>
            <p className="demo-eyebrow">THE VANTA EDIT · 01</p>
            <h2 id="vanta-shop-title">Find your everyday.</h2>
          </div>
          <p>A fictional six-piece capsule · sample prices in ZAR</p>
        </div>
        <div aria-label="Filter products by category" className="vanta-filters">
          {categories.map((category) => (
            <button
              aria-pressed={activeCategory === category}
              className={activeCategory === category ? "is-active" : ""}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
          <span className="vanta-filters__count">
            {String(visibleProducts.length).padStart(2, "0")} pieces
          </span>
        </div>
        <div className="vanta-product-grid">
          {visibleProducts.map((product, index) => (
            <article className="vanta-product-card" key={product.slug}>
              <Link
                aria-label={`View ${product.name} details`}
                className="vanta-product-card__image-link"
                href={`/projects/vanta/products/${product.slug}`}
              >
                <ProductImage product={product} />
                <span className="vanta-product-card__index">
                  {String(index + 1).padStart(2, "0")} / 06
                </span>
                <span className="vanta-product-card__view">
                  View piece <span aria-hidden="true">↗</span>
                </span>
              </Link>
              <div className="vanta-product-card__info">
                <div>
                  <Link href={`/projects/vanta/products/${product.slug}`}>
                    {product.name}
                  </Link>
                  <span>{product.note}</span>
                  <div
                    aria-label={`${product.colors.length} colours available`}
                    className="vanta-product-card__swatches"
                    role="img"
                  >
                    {product.colors.map((color) => (
                      <span
                        aria-hidden="true"
                        key={color.name}
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                    <small>{product.colors.length} colours</small>
                  </div>
                </div>
                <strong>{formatZar(product.price)}</strong>
              </div>
              <button
                className="vanta-product-card__add"
                onClick={() => addProduct(product.slug, product.quickAddSize)}
                type="button"
              >
                Quick add · {product.quickAddSize} <span aria-hidden="true">+</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="vanta-story-title" className="vanta-story" id="about-vanta">
        <div className="vanta-story__mark" aria-hidden="true">V</div>
        <div>
          <p className="demo-eyebrow">A CAPSULE BUILT AROUND FORM</p>
          <h2 id="vanta-story-title">Less noise. More intent.</h2>
          <p>
            VANTA is a fictional premium streetwear label concept by ARCFORM
            DIGITAL. The lookbook uses illustrative stock photography with
            digital VANTA marks; no real products are sold. Explore the
            responsive retail journey, from product discovery through a
            simulated checkout.
          </p>
        </div>
        <Link className="vanta-text-link" href="/#projects">
          More ARCFORM demonstrations <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
