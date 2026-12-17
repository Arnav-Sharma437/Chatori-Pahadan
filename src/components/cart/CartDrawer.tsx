"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BadgePercent, Gift, Minus, Plus, Tag, Trash2, Truck, X } from "lucide-react";
import Image from "@/components/ui/AppImage";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useCart } from "@/components/cart/CartContext";
import { useStorefront } from "@/components/store/StorefrontProvider";
import { LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { openRazorpayCheckout, placeStoreOrder, quoteCoupon, type CouponQuote } from "@/lib/storefront";
import { formatINR } from "@/utils/format";

const MILESTONES = [
  {
    amount: 999,
    label: "Free Gift",
    icon: Gift,
    title: "Woohoo!",
    body: "You just got a free gift with your purchase!",
    action: "Awesome",
  },
  {
    amount: 1200,
    label: "Free Shipping",
    icon: Truck,
    title: "Awesome!",
    body: "Free shipping just unlocked on this order!",
    action: "Woohoo",
  },
  {
    amount: 1499,
    label: "5% OFF",
    icon: BadgePercent,
    title: "Woohoo!",
    body: "You just unlocked 5% off!",
    action: "Awesome",
  },
  {
    amount: 2499,
    label: "8% OFF",
    icon: BadgePercent,
    title: "Awesome!",
    body: "You just unlocked 8% off!",
    action: "Woohoo",
  },
] as const;

function milestoneProgress(subtotal: number) {
  const marks = MILESTONES.map((milestone) => milestone.amount);
  if (subtotal < marks[0]) return 0;
  if (subtotal >= marks[marks.length - 1]) return 100;
  for (let index = 0; index < marks.length - 1; index += 1) {
    const next = marks[index + 1];
    if (subtotal <= next) {
      const span = (subtotal - marks[index]) / (next - marks[index]);
      const start = (index / (marks.length - 1)) * 100;
      const end = ((index + 1) / (marks.length - 1)) * 100;
      return start + span * (end - start);
    }
  }
  return 100;
}

const CONFETTI = Array.from({ length: 32 }, (_, index) => ({
  id: index,
  left: (index * 17) % 100,
  delay: (index % 8) * 0.08,
  duration: 2.4 + (index % 5) * 0.25,
  rotate: (index * 47) % 360,
  color: ["#008f86", "#eaa524", "#f9dc96", "#187568", "#e84025", "#034320"][index % 6],
  size: 7 + (index % 4) * 2,
  rounded: index % 3 === 0,
}));

export function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, totalItems, updateQuantity, removeItem, clearCart } =
    useCart();
  const { settings } = useStorefront();
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<CouponQuote | null>(null);
  const [couponError, setCouponError] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [notice, setNotice] = useState("");
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    line1: "",
    city: "",
    state: "",
    postal_code: "",
    payment_method: "cod" as "cod" | "prepaid",
  });
  const [celebration, setCelebration] = useState<(typeof MILESTONES)[number] | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const previousSubtotal = useRef<number | null>(null);

  const compareTotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + (item.compareAtPrice ?? item.price) * item.quantity,
        0
      ),
    [items]
  );

  const tierRate = subtotal >= 2499 ? 0.08 : subtotal >= 1499 ? 0.05 : 0;
  const tierOff = Math.round(subtotal * tierRate);
  const afterTier = subtotal - tierOff;
  const couponOff = coupon?.discount ?? 0;
  const freeShippingAt = settings?.free_shipping_threshold ?? 1200;
  const shippingCharge = settings?.shipping_charge ?? 0;
  const shipping = subtotal === 0 || subtotal >= freeShippingAt ? 0 : shippingCharge;
  const tax = !settings || settings.tax_inclusive || settings.tax_rate === 0
    ? 0
    : Math.round(Math.max(0, afterTier - couponOff + shipping) * (settings.tax_rate / 100));
  const total = Math.max(0, afterTier - couponOff + shipping + tax);
  const saved = Math.max(0, compareTotal - total);
  const nextMilestone = MILESTONES.find((milestone) => subtotal < milestone.amount);
  const progress = milestoneProgress(subtotal);

  useEffect(() => {
    if (previousSubtotal.current === null) {
      previousSubtotal.current = subtotal;
      return;
    }
    const previous = previousSubtotal.current;
    previousSubtotal.current = subtotal;
    if (!isOpen || subtotal <= previous) return;
    const crossed = [...MILESTONES].reverse().find(
      (milestone) => previous < milestone.amount && subtotal >= milestone.amount
    );
    if (!crossed) return;
    setCelebration(crossed);
    setShowConfetti(true);
    const timer = window.setTimeout(() => setShowConfetti(false), 4200);
    return () => window.clearTimeout(timer);
  }, [subtotal, isOpen]);

  async function applyCoupon() {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    try {
      const quote = await quoteCoupon(code, subtotal);
      setCoupon(quote);
      setCouponError("");
    } catch (caught) {
      setCoupon(null);
      setCouponError(caught instanceof Error ? caught.message : "That code is not active.");
    }
  }

  const couponCode = coupon?.code ?? "";

  useEffect(() => {
    if (!couponCode) return;
    let cancelled = false;
    quoteCoupon(couponCode, subtotal).then((quote) => {
      if (!cancelled) setCoupon(quote);
    }).catch((caught) => {
      if (cancelled) return;
      setCoupon(null);
      setCouponError(caught instanceof Error ? caught.message : "That code is not active.");
    });
    return () => {
      cancelled = true;
    };
  }, [subtotal, couponCode]);

  async function checkout(event: FormEvent) {
    event.preventDefault();
    setCheckingOut(true);
    setCheckoutError("");
    setNotice("");
    try {
      const placed = await placeStoreOrder({
        items: items.map((item) => ({ slug: item.slug, weight: item.weight, quantity: item.quantity })),
        coupon: coupon?.code ?? null,
        customer_name: customer.name,
        customer_email: customer.email,
        customer_phone: customer.phone,
        line1: customer.line1,
        city: customer.city,
        state: customer.state,
        postal_code: customer.postal_code,
        payment_method: customer.payment_method,
      });
      let paymentStatus = placed.payment_status;
      if (placed.razorpay) {
        paymentStatus = await openRazorpayCheckout({
          ...placed.razorpay,
          order_number: placed.order_number,
        });
      }
      clearCart();
      setCoupon(null);
      setCheckoutOpen(false);
      setNotice(
        paymentStatus === "paid"
          ? `Order ${placed.order_number} is paid. Razorpay confirmed the payment.`
          : `Order ${placed.order_number} is pending. Payment status: ${paymentStatus}. Payment has not been collected.`,
      );
    } catch (caught) {
      setCheckoutError(caught instanceof Error ? caught.message : "Checkout could not be completed.");
    } finally {
      setCheckingOut(false);
    }
  }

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
            className="relative z-10 flex h-full w-full max-w-md flex-col overflow-hidden bg-ivory shadow-2xl"
          >
            {showConfetti ? (
              <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
                {CONFETTI.map((piece) => (
                  <motion.span
                    key={piece.id}
                    initial={{ y: -24, rotate: 0, opacity: 1 }}
                    animate={{ y: 760, rotate: piece.rotate, opacity: [1, 1, 0] }}
                    transition={{
                      duration: piece.duration,
                      delay: piece.delay,
                      ease: "easeIn",
                    }}
                    className="absolute top-0 block"
                    style={{
                      left: `${piece.left}%`,
                      width: piece.size,
                      height: piece.rounded ? piece.size : piece.size * 1.6,
                      backgroundColor: piece.color,
                      borderRadius: piece.rounded ? 999 : 2,
                    }}
                  />
                ))}
              </div>
            ) : null}

            <div className="flex items-center justify-between border-b border-parchment px-5 py-4">
              <h2 className="font-display text-sm font-semibold tracking-[0.16em] text-ink uppercase">
                Your Cart ({totalItems})
              </h2>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="text-ink-muted transition-colors hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-forest px-5 py-2 text-center text-xs font-medium text-ivory">
              Avail 5% discount on prepaid transactions.
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <p className="font-display text-2xl font-semibold text-ink">
                  Your cart is empty
                </p>
                <p className="text-sm text-ink-muted">
                  Add a jar to unlock a free gift above {formatINR(999)}.
                </p>
                <LinkButton href="/shop" variant="secondary" size="md">
                  Shop the Pantry
                </LinkButton>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                  <div className="space-y-4">
                    <p className="text-center text-sm font-medium text-forest">
                      {nextMilestone
                        ? nextMilestone.amount === 999
                          ? `Get a Free Gift by adding items worth ${formatINR(nextMilestone.amount - subtotal)}`
                          : nextMilestone.amount === 1200
                            ? `Get free shipping by adding items worth ${formatINR(nextMilestone.amount - subtotal)}`
                            : nextMilestone.amount === 1499
                              ? `Get 5% off by adding items worth ${formatINR(nextMilestone.amount - subtotal)}`
                              : `Get 8% off by adding items worth ${formatINR(nextMilestone.amount - subtotal)}`
                        : "You've unlocked every cart reward"}
                    </p>
                    <div className="relative">
                      <div className="absolute top-3.5 right-8 left-8 h-1 -translate-y-1/2 rounded-full bg-forest/15">
                        <div
                          className="h-full rounded-full bg-forest transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <div className="relative flex justify-between">
                        {MILESTONES.map((milestone) => {
                          const reached = subtotal >= milestone.amount;
                          const Icon = milestone.icon;
                          return (
                            <div key={milestone.amount} className="flex w-16 flex-col items-center">
                              <span
                                className={cn(
                                  "relative z-10 flex h-7 w-7 items-center justify-center rounded-full border",
                                  reached
                                    ? "border-forest bg-forest text-ivory"
                                    : "border-forest/30 bg-ivory text-forest"
                                )}
                              >
                                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                              <span className="mt-1 text-[11px] font-semibold text-ink">
                                {formatINR(milestone.amount)}
                              </span>
                              <span className="text-center text-[10px] leading-tight text-forest">
                                {milestone.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.weight}`}
                      className="flex gap-3 rounded-2xl border border-parchment bg-cream/40 p-3"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-ivory">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-sm leading-snug font-semibold text-ink">
                              {item.name}
                            </h3>
                            <p className="text-xs text-ink-muted">Pack of 1 · {item.weight}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-ink">
                              {formatINR(item.price * item.quantity)}
                            </p>
                            {item.compareAtPrice ? (
                              <p className="text-xs text-ink-muted line-through">
                                {formatINR(item.compareAtPrice * item.quantity)}
                              </p>
                            ) : null}
                          </div>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId, item.weight)}
                            aria-label={`Remove ${item.name}`}
                            className="text-ink-muted hover:text-chilli"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                          <div className="inline-flex items-center rounded-full border border-parchment bg-ivory">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.weight, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="flex h-7 w-7 items-center justify-center"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-5 text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.productId, item.weight, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="flex h-7 w-7 items-center justify-center"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {subtotal >= 999 ? (
                    <div className="flex items-center gap-3 rounded-2xl border border-forest/20 bg-forest/5 p-3">
                      <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-forest text-ivory">
                        <Gift className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <div className="flex flex-1 items-center justify-between gap-3">
                        <div>
                          <p className="font-display text-sm font-semibold text-ink">Mystery Gift</p>
                          <p className="text-xs text-ink-muted">Pack of 1</p>
                        </div>
                        <p className="text-sm font-semibold text-forest">Free</p>
                      </div>
                    </div>
                  ) : null}

                  <form
                    className="flex items-center gap-2 rounded-xl border border-parchment px-3 py-2.5"
                    onSubmit={(event) => {
                      event.preventDefault();
                      applyCoupon();
                    }}
                  >
                    <Tag className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                    <input
                      value={couponInput}
                      onChange={(event) => setCouponInput(event.target.value)}
                      placeholder="Enter coupon code"
                      aria-label="Coupon code"
                      className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-muted"
                    />
                    <button type="submit" className="text-xs font-semibold text-forest">
                      Apply
                    </button>
                  </form>
                  {coupon ? (
                    <p className="text-xs font-medium text-forest">{coupon.code} applied · {coupon.label}</p>
                  ) : null}
                  {couponError ? <p className="text-xs text-chilli">{couponError}</p> : null}
                </div>

                {celebration ? (
                  <div className="border-t border-parchment bg-ivory px-5 py-6 text-center">
                    <p className="font-display text-3xl font-semibold text-ink">
                      {celebration.title}
                    </p>
                    <p className="mx-auto mt-2 max-w-xs text-sm font-medium text-forest">
                      {celebration.body}
                    </p>
                    <button
                      type="button"
                      onClick={() => setCelebration(null)}
                      className="mt-4 w-full rounded-full bg-chilli py-3 text-sm font-semibold text-ivory transition-colors hover:bg-chilli-dark"
                    >
                      {celebration.action}
                    </button>
                  </div>
                ) : null}

                <div className="border-t border-parchment">
                  <p className="bg-forest px-5 py-2 text-center text-xs font-medium text-ivory">
                    {subtotal >= freeShippingAt
                      ? "Free shipping unlocked"
                      : shippingCharge === 0
                        ? `Free Shipping For Orders above INR ${freeShippingAt}`
                        : `Shipping ${formatINR(shippingCharge)} · Free above ${formatINR(freeShippingAt)}`}
                  </p>
                  <div className="flex items-end justify-between px-5 py-3">
                    <p className="text-sm font-medium text-ink">Estimated total</p>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-ink">
                        {saved > 0 ? (
                          <span className="mr-2 font-normal text-ink-muted line-through">
                            {formatINR(compareTotal)}
                          </span>
                        ) : null}
                        {formatINR(total)}
                      </p>
                      {saved > 0 ? (
                        <p className="text-xs font-medium text-forest">
                          You saved {formatINR(saved)}!
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <div className="space-y-3 px-5 pb-5">
                    {shipping > 0 ? <p className="text-xs text-ink-muted">Shipping {formatINR(shipping)}</p> : null}
                    {tax > 0 ? <p className="text-xs text-ink-muted">Tax {formatINR(tax)}</p> : null}
                    {notice ? <p className="text-sm text-forest">{notice}</p> : null}
                    {checkoutOpen ? (
                      <form onSubmit={checkout} className="space-y-2">
                        <input required placeholder="Full name" value={customer.name} onChange={(event) => setCustomer({ ...customer, name: event.target.value })} className="w-full rounded-lg border border-parchment px-3 py-2 text-sm" />
                        <input required type="email" placeholder="Email" value={customer.email} onChange={(event) => setCustomer({ ...customer, email: event.target.value })} className="w-full rounded-lg border border-parchment px-3 py-2 text-sm" />
                        <input required placeholder="Phone" value={customer.phone} onChange={(event) => setCustomer({ ...customer, phone: event.target.value })} className="w-full rounded-lg border border-parchment px-3 py-2 text-sm" />
                        <input required placeholder="Address" value={customer.line1} onChange={(event) => setCustomer({ ...customer, line1: event.target.value })} className="w-full rounded-lg border border-parchment px-3 py-2 text-sm" />
                        <input required placeholder="City" value={customer.city} onChange={(event) => setCustomer({ ...customer, city: event.target.value })} className="w-full rounded-lg border border-parchment px-3 py-2 text-sm" />
                        <input required placeholder="State" value={customer.state} onChange={(event) => setCustomer({ ...customer, state: event.target.value })} className="w-full rounded-lg border border-parchment px-3 py-2 text-sm" />
                        <input required placeholder="PIN code" value={customer.postal_code} onChange={(event) => setCustomer({ ...customer, postal_code: event.target.value })} className="w-full rounded-lg border border-parchment px-3 py-2 text-sm" />
                        <select value={customer.payment_method} onChange={(event) => setCustomer({ ...customer, payment_method: event.target.value as "cod" | "prepaid" })} className="w-full rounded-lg border border-parchment px-3 py-2 text-sm">
                          {(settings?.cod_enabled ?? true) ? <option value="cod">Cash on delivery</option> : null}
                          {settings?.prepaid_enabled ? <option value="prepaid">Prepaid — Razorpay</option> : null}
                        </select>
                        {checkoutError ? <p className="text-xs text-chilli">{checkoutError}</p> : null}
                        <button type="submit" disabled={checkingOut} className="w-full rounded-full bg-chilli py-3 text-sm font-semibold text-ivory disabled:opacity-60">
                          {checkingOut ? "Placing order…" : "Place order"}
                        </button>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setCheckoutOpen(true)}
                        className="w-full rounded-full bg-chilli py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-chilli-dark"
                      >
                        Checkout
                      </button>
                    )}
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
