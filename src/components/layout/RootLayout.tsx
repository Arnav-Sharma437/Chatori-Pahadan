import { Outlet, ScrollRestoration } from "react-router-dom";
import { CartProvider } from "@/components/cart/CartContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/motion/MotionProvider";

export function RootLayout() {
  return (
    <MotionProvider>
      <CartProvider>
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <CartDrawer />
        <ScrollRestoration />
      </CartProvider>
    </MotionProvider>
  );
}
