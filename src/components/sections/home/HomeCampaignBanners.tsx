import { Container } from "@/components/ui/Container";
import { PublishedBanners } from "@/components/store/PublishedBanners";
import { usePlacementBanners } from "@/components/store/StorefrontProvider";

/**
 * Campaign banners published from the admin. Nothing is drawn when that
 * placement is empty.
 */
export function HomeCampaignBanners() {
  const banners = usePlacementBanners("campaign");

  if (!banners || banners.length === 0) return null;

  return (
    <section aria-label="Campaign banners" className="bg-ivory pb-4 sm:pb-6">
      <Container>
        <PublishedBanners banners={banners} variant="campaign" />
      </Container>
    </section>
  );
}
