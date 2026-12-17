"use client";

import Link from "next/link";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import DemoProjectNotice from "@/components/demo-project-notice";
import { ProductImage } from "@/components/vanta-product-image";
import { formatZar, vantaProducts } from "@/lib/demo-project-data";

type CartLine = {
  key: string;
  productSlug: string;
  size: string;
  color: string;
  quantity: number;
};

type VantaCartContextValue = {
  itemCount: number;
  addToCart: (productSlug: string, size: string, color: string, quantity?: number) => void;
  changeQuantity: (key: string, amount: number) => void;
  removeFromCart: (key: string) => void;
  openCart: () => void;
};

const VantaCartContext = createContext<VantaCartContextValue | null>(null);

export function useVantaCart() {
  const context = useContext(VantaCartContext);
  if (!context) {
    throw new Error("useVantaCart must be used inside VantaStoreShell.");
  }
  return context;
}

export default function VantaStoreShell({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => {
    const product = vantaProducts.find((entry) => entry.slug === item.productSlug);
    return total + (product?.price ?? 0) * item.quantity;
  }, 0);
  const delivery = subtotal === 0 ? 0 : 85;
  const total = subtotal + delivery;

  const value = useMemo<VantaCartContextValue>(
    () => ({
      itemCount,
      addToCart: (productSlug, size, color, quantity = 1) => {
        const key = `${productSlug}:${size}:${color}`;
        setCart((current) => {
          const existing = current.find((item) => item.key === key);
          if (existing) {
            return current.map((item) =>
              item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
            );
          }
          return [...current, { key, productSlug, size, color, quantity }];
        });
      },
      changeQuantity: (key, amount) => {
        setCart((current) =>
          current.flatMap((item) => {
            if (item.key !== key) return [item];
            const quantity = item.quantity + amount;
            return quantity > 0 ? [{ ...item, quantity }] : [];
          }),
        );
      },
      removeFromCart: (key) => {
        setCart((current) => current.filter((item) => item.key !== key));
      },
      openCart: () => {
        setCheckoutComplete(false);
        setCheckoutOpen(false);
        setCartOpen(true);
      },
    }),
    [itemCount],
  );

  useEffect(() => {
    if (!cartOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setCartOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cartOpen]);

  function completeCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCart([]);
    setCheckoutOpen(false);
    setCheckoutComplete(true);
  }

  return (
    <VantaCartContext.Provider value={value}>
      <div className="demo-site vanta-site">
        <a className="demo-skip-link" href="#vanta-main">Skip to content</a>
        <DemoProjectNotice />
        <header className="vanta-header">
          <Link aria-label="VANTA store home" className="vanta-brand" href="/projects/vanta">
            VANTA<span aria-hidden="true">®</span>
          </Link>
          <nav aria-label="VANTA store navigation">
            <Link href="/projects/vanta#shop">Shop</Link>
            <Link href="/projects/vanta#about-vanta">Our approach</Link>
            <span className="vanta-header__location">FICTIONAL STREETWEAR CONCEPT</span>
          </nav>
          <details className="vanta-mobile-menu">
            <summary>Menu <span aria-hidden="true">⌄</span></summary>
            <nav aria-label="VANTA mobile navigation">
              <Link href="/projects/vanta#shop">Shop</Link>
              <Link href="/projects/vanta#about-vanta">Our approach</Link>
            </nav>
          </details>
          <button
            aria-haspopup="dialog"
            className="vanta-cart-trigger"
            onClick={() => setCartOpen(true)}
            type="button"
          >
            Bag <span>{itemCount}</span>
          </button>
        </header>
        {children}
        <footer className="vanta-footer">
          <Link className="vanta-brand" href="/projects/vanta">VANTA<span aria-hidden="true">®</span></Link>
          <span>Fictional store concept by ARCFORM DIGITAL.</span>
          <Link href="/">Back to ARCFORM ↗</Link>
        </footer>

        {cartOpen && (
          <div
            className="vanta-cart-backdrop"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setCartOpen(false);
            }}
          >
            <section
              aria-labelledby="vanta-cart-title"
              aria-modal="true"
              className="vanta-cart-panel"
              role="dialog"
            >
              <div className="vanta-cart-panel__heading">
                <div>
                  <p className="demo-eyebrow">YOUR SELECTION</p>
                  <h2 id="vanta-cart-title">
                    {checkoutComplete ? "Thank you." : checkoutOpen ? "Checkout" : "Your bag"}
                  </h2>
                </div>
                <button
                  aria-label="Close bag"
                  autoFocus
                  className="vanta-cart-close"
                  onClick={() => setCartOpen(false)}
                  type="button"
                >
                  ×
                </button>
              </div>

              {checkoutComplete ? (
                <div className="vanta-checkout-success" role="status">
                  <span aria-hidden="true">✓</span>
                  <h3>Demo checkout complete</h3>
                  <p>
                    No order was placed and no payment or personal details were
                    sent. Your demonstration bag has been cleared.
                  </p>
                  <button
                    className="vanta-button vanta-button--dark"
                    onClick={() => {
                      setCartOpen(false);
                      setCheckoutComplete(false);
                    }}
                    type="button"
                  >
                    Continue browsing
                  </button>
                </div>
              ) : checkoutOpen ? (
                <form className="vanta-checkout-form" onSubmit={completeCheckout}>
                  <p className="vanta-checkout-form__note">
                    Sample checkout only. Details stay in this browser and are
                    not sent or stored.
                  </p>
                  <label>
                    Full name
                    <input autoComplete="name" name="name" required />
                  </label>
                  <label>
                    Email address
                    <input autoComplete="email" name="email" required type="email" />
                  </label>
                  <label>
                    Delivery address
                    <input autoComplete="street-address" name="address" required />
                  </label>
                  <div className="vanta-checkout-form__row">
                    <label>
                      City
                      <input autoComplete="address-level2" name="city" required />
                    </label>
                    <label>
                      Postal code
                      <input autoComplete="postal-code" name="postalCode" required />
                    </label>
                  </div>
                  <div className="vanta-cart-total">
                    <span>Demo total</span>
                    <strong>{formatZar(total)}</strong>
                  </div>
                  <button className="vanta-button vanta-button--dark" type="submit">
                    Simulate checkout <span aria-hidden="true">↗</span>
                  </button>
                  <button
                    className="vanta-button vanta-button--quiet"
                    onClick={() => setCheckoutOpen(false)}
                    type="button"
                  >
                    Back to bag
                  </button>
                </form>
              ) : cart.length > 0 ? (
                <>
                  <div className="vanta-cart-lines">
                    {cart.map((line) => {
                      const product = vantaProducts.find(
                        (entry) => entry.slug === line.productSlug,
                      );
                      if (!product) return null;
                      const color = product.colors.find((entry) => entry.name === line.color);
                      if (!color) {
                        throw new Error(`Unknown VANTA colour "${line.color}" for ${product.slug}.`);
                      }

                      return (
                        <article className="vanta-cart-line" key={line.key}>
                          <div className="vanta-cart-line__image">
                            <ProductImage
                              color={color}
                              decorative
                              imageIndex={color.imageIndex ?? 0}
                              product={product}
                              sizes="60px"
                            />
                          </div>
                          <div className="vanta-cart-line__info">
                            <Link href={`/projects/vanta/products/${product.slug}`}>
                              {product.name}
                            </Link>
                            <span>
                              {line.size === "One size" ? "One size" : `Size ${line.size}`} · {line.color} · {formatZar(product.price)}
                            </span>
                            <div className="vanta-quantity" aria-label={`Quantity of ${product.name}`}>
                              <button
                                aria-label={`Decrease ${product.name} quantity`}
                                onClick={() => value.changeQuantity(line.key, -1)}
                                type="button"
                              >
                                −
                              </button>
                              <span>{line.quantity}</span>
                              <button
                                aria-label={`Increase ${product.name} quantity`}
                                onClick={() => value.changeQuantity(line.key, 1)}
                                type="button"
                              >
                                +
                              </button>
                            </div>
                          </div>
                          <button
                            aria-label={`Remove ${product.name} from bag`}
                            className="vanta-cart-line__remove"
                            onClick={() => value.removeFromCart(line.key)}
                            type="button"
                          >
                            Remove
                          </button>
                        </article>
                      );
                    })}
                  </div>
                  <div className="vanta-cart-summary">
                    <p><span>Subtotal</span><strong>{formatZar(subtotal)}</strong></p>
                    <p><span>Sample delivery</span><strong>{formatZar(delivery)}</strong></p>
                    <p className="vanta-cart-summary__total"><span>Total</span><strong>{formatZar(total)}</strong></p>
                    <button
                      className="vanta-button vanta-button--dark"
                      onClick={() => setCheckoutOpen(true)}
                      type="button"
                    >
                      Continue to checkout <span aria-hidden="true">↗</span>
                    </button>
                    <p className="vanta-cart-summary__disclaimer">
                      Fictional demo. No payment will be collected.
                    </p>
                  </div>
                </>
              ) : (
                <div className="vanta-cart-empty">
                  <span aria-hidden="true">○</span>
                  <h3>Your bag is taking a breather.</h3>
                  <p>Add a sample piece to try the cart and checkout interactions.</p>
                  <button
                    className="vanta-button vanta-button--dark"
                    onClick={() => setCartOpen(false)}
                    type="button"
                  >
                    Explore the collection
                  </button>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </VantaCartContext.Provider>
  );
}
