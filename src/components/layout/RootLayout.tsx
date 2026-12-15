import { Outlet, ScrollRestoration } from "react-router-dom";
import { CartProvider } from "@/components/cart/CartContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { StorefrontProvider } from "@/components/store/StorefrontProvider";

export function RootLayout() {
  return (
    <MotionProvider>
      <StorefrontProvider>
      <CartProvider>
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <CartDrawer />
        <ScrollRestoration />
      </CartProvider>
      </StorefrontProvider>
    </MotionProvider>
  );
}
