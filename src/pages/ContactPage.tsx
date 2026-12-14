import { DocumentTitle } from "@/components/DocumentTitle";
import { ContactPageView } from "@/components/contact/ContactPageView";

export function ContactPage() {
  return (
    <>
      <DocumentTitle
        title="Contact"
        description="Write to Chatori Pahadan in Palampur, Himachal Pradesh for orders, gifting boxes, and stockist inquiries."
      />
      <ContactPageView />
    </>
  );
}
