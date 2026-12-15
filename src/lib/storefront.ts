const catalogApi = "/dev/himswad-api/api";

export interface PublicSettings {
  store_name: string;
  contact_email: string | null;
  contact_phone: string | null;
  contact_address: string | null;
  currency: string;
  shipping_charge: number;
  free_shipping_threshold: number;
  tax_rate: number;
  tax_inclusive: boolean;
  cod_enabled: boolean;
  prepaid_enabled: boolean;
  payment_provider: string | null;
  payment_key: string | null;
  delivery_note: string | null;
  delivery_days: string | null;
  logo_url: string | null;
  favicon_url: string | null;
}

export interface StoreBanner {
  id: number;
  placement: "hero" | "campaign";
  heading: string | null;
  description: string | null;
  cta_text: string | null;
  cta_link: string | null;
  desktop_image: string;
  mobile_image: string | null;
  sort_order: number;
}

export interface StoreSection {
  key: string;
  label: string;
  sort_order: number;
  is_visible: boolean;
}

export interface StoreOffer {
  code: string;
  type: "percent" | "fixed";
  value: number;
}

export interface FeaturedCategory {
  id: number;
  name: string;
  slug: string;
  image: string | null;
  description: string | null;
}

export interface StorefrontContent {
  settings: PublicSettings;
  banners: StoreBanner[];
  sections: StoreSection[];
  featured_categories: FeaturedCategory[];
  offer: StoreOffer | null;
}

export interface CouponQuote {
  code: string;
  type: "percent" | "fixed";
  value: number;
  discount: number;
  label: string;
}

export async function fetchStorefront(): Promise<StorefrontContent | null> {
  try {
    const response = await fetch(`${catalogApi}/storefront`, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return null;
    return (await response.json()) as StorefrontContent;
  } catch {
    return null;
  }
}

export async function quoteCoupon(code: string, subtotal: number): Promise<CouponQuote> {
  const response = await fetch(`${catalogApi}/coupons/quote`, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({ code, subtotal }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body.message || "That code is not active.");
  }
  return body as CouponQuote;
}

export async function placeStoreOrder(input: {
  items: Array<{ slug: string; weight: string; quantity: number }>;
  coupon: string | null;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  line1: string;
  city: string;
  state: string;
  postal_code: string;
  payment_method: "cod" | "prepaid";
}): Promise<{ order_number: string; payment_status: string; total: number }> {
  async function send<T>(path: string, options: RequestInit): Promise<T> {
    const response = await fetch(`${catalogApi}${path}`, {
      ...options,
      headers: { Accept: "application/json", "Content-Type": "application/json" },
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      const message = response.status === 404
        ? "One of these jars is not available for checkout yet."
        : body.message || "Checkout could not be completed.";
      throw new Error(message);
    }
    return body as T;
  }

  const cart = await send<{ data: { token: string } }>("/carts", { method: "POST" });
  for (const item of input.items) {
    await send(`/carts/${cart.data.token}/items`, {
      method: "POST",
      body: JSON.stringify(item),
    });
  }
  if (input.coupon) {
    await send(`/carts/${cart.data.token}/coupon`, {
      method: "POST",
      body: JSON.stringify({ code: input.coupon }),
    });
  }
  const order = await send<{ data: { order_number: string; payment_status: string; total: number } }>("/orders", {
    method: "POST",
    body: JSON.stringify({
      cart_token: cart.data.token,
      customer_name: input.customer_name,
      customer_email: input.customer_email,
      customer_phone: input.customer_phone,
      line1: input.line1,
      city: input.city,
      state: input.state,
      postal_code: input.postal_code,
      payment_method: input.payment_method,
    }),
  });
  return order.data;
}
