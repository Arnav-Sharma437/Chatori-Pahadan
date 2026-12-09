import type { Metadata } from "next";
import { ContactPageView } from "@/components/contact/ContactPageView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write to Chatori Pahadan in Palampur, Himachal Pradesh for orders, gifting boxes, and stockist inquiries.",
};

export default function ContactPage() {
  return <ContactPageView />;
}
