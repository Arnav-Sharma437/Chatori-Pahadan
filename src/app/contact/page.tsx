import type { Metadata } from "next";
import { ContactFoundation } from "@/components/contact/ContactFoundation";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Chatori Pahadan for orders, gifting, and stockist inquiries.",
};

export default function ContactPage() {
  return <ContactFoundation />;
}
