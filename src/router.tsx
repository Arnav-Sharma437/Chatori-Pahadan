import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "@/components/layout/RootLayout";
import { BlogPage } from "@/pages/BlogPage";
import { CategoriesPage } from "@/pages/CategoriesPage";
import { ContactPage } from "@/pages/ContactPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { ProductPage } from "@/pages/ProductPage";
import { ShopPage } from "@/pages/ShopPage";
import { AdminLoginPage } from "@/pages/admin/AdminLoginPage";
import { AdminShell } from "@/pages/admin/AdminShell";
import { CategoriesAdminPage } from "@/pages/admin/CategoriesAdminPage";
import { CustomerDetailPage } from "@/pages/admin/CustomerDetailPage";
import { CustomersPage } from "@/pages/admin/CustomersPage";
import { DashboardPage } from "@/pages/admin/DashboardPage";
import { OrderDetailPage } from "@/pages/admin/OrderDetailPage";
import { OrdersPage } from "@/pages/admin/OrdersPage";
import { ProductFormPage } from "@/pages/admin/ProductFormPage";
import { BannersPage } from "@/pages/admin/BannersPage";
import { BrandingPage } from "@/pages/admin/BrandingPage";
import { CouponsPage } from "@/pages/admin/CouponsPage";
import { HomepagePage } from "@/pages/admin/HomepagePage";
import { ProductsPage } from "@/pages/admin/ProductsPage";
import { SettingsPage } from "@/pages/admin/SettingsPage";

const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <RootLayout />,
      children: [
        { index: true, element: <HomePage /> },
        { path: "shop", element: <ShopPage /> },
        { path: "shop/:slug", element: <ProductPage /> },
        { path: "categories", element: <CategoriesPage /> },
        { path: "contact", element: <ContactPage /> },
        { path: "blog", element: <BlogPage /> },
        { path: "*", element: <NotFoundPage /> },
      ],
    },
    { path: "/admin/login", element: <AdminLoginPage /> },
    {
      path: "/admin",
      element: <AdminShell />,
      children: [
        { index: true, element: <DashboardPage /> },
        { path: "products", element: <ProductsPage /> },
        { path: "products/new", element: <ProductFormPage /> },
        { path: "products/:id", element: <ProductFormPage /> },
        { path: "categories", element: <CategoriesAdminPage /> },
        { path: "orders", element: <OrdersPage /> },
        { path: "orders/:id", element: <OrderDetailPage /> },
        { path: "customers", element: <CustomersPage /> },
        { path: "customers/:id", element: <CustomerDetailPage /> },
        { path: "coupons", element: <CouponsPage /> },
        { path: "banners", element: <BannersPage /> },
        { path: "homepage", element: <HomepagePage /> },
        { path: "branding", element: <BrandingPage /> },
        { path: "settings", element: <SettingsPage /> },
      ],
    },
  ],
  { basename },
);
