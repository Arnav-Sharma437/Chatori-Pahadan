"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/components/cart/CartContext";
import { Button, LinkButton } from "@/components/ui/Button";
import { formatINR } from "@/utils/format";

export function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, totalItems, updateQuantity, removeItem, clearCart } =
    useCart();

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-ink/45 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            aria-label="Shopping cart"
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-parchment bg-ivory shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-parchment px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-chilli" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Your Pantry Bag
                </h2>
                <span className="rounded-full bg-mustard-soft px-2.5 py-0.5 font-mono text-xs font-medium text-ink">
                  {totalItems}
                </span>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-parchment text-ink-muted transition-colors hover:bg-cream hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cream text-chilli">
                  <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <p className="font-display text-2xl font-semibold text-ink">
                    Your pantry bag is empty
                  </p>
                  <p className="text-sm text-ink-muted">
                    Add a sun-cured Pahadi achaar or orchard chutney to start your Himalayan tasting box.
                  </p>
                </div>
                <LinkButton href="/shop" variant="primary" size="md" className="mt-2">
                  Explore Bestsellers
                </LinkButton>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.weight}`}
                      className="flex gap-4 rounded-2xl border border-parchment bg-cream/45 p-3.5"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-parchment bg-ivory">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-lg leading-snug font-semibold text-ink">
                              {item.name}
                            </h3>
                            <p className="font-mono text-xs text-ink-muted">
                              Jar · {item.weight}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId, item.weight)}
                            aria-label={`Remove ${item.name}`}
                            className="text-ink-muted transition-colors hover:text-chilli"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-parchment bg-ivory">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.weight, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center text-ink-muted hover:text-ink"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-6 text-center font-mono text-xs font-medium text-ink">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.weight, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center text-ink-muted hover:text-ink"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <p className="font-mono text-sm font-semibold text-ink">
                            {formatINR(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-parchment bg-cream/60 px-6 py-5">
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-ink-muted">Subtotal</span>
                    <span className="font-mono text-lg font-semibold text-ink">
                      {formatINR(subtotal)}
                    </span>
                  </div>
                  <p className="mb-4 text-xs text-ink-muted">
                    Complimentary pan-India shipping on orders above ₹999.
                  </p>
                  <div className="flex flex-col gap-2.5">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full"
                      onClick={closeCart}
                    >
                      Continue Browsing (Frontend Preview)
                    </Button>
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-center font-mono text-xs text-ink-muted underline-offset-4 hover:text-chilli hover:underline"
                    >
                      Clear Bag
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
