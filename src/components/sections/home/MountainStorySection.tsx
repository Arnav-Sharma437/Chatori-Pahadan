import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";

const STORY_IMAGES = [
  {
    src: "/images/story-blossom-terrace.jpg",
    alt: "White blossoms on a Himachal hillside terrace above forested mountains",
  },
  {
    src: "/images/story-apple-orchard.jpg",
    alt: "Red apples ripening in a grassy Himachal orchard",
  },
] as const;

/**
 * Editorial brand story placed directly under the benefits marquee.
 */
export function MountainStorySection() {
  return (
    <section className="bg-ivory pt-14 pb-6 sm:pt-20 sm:pb-8 lg:pt-24">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          <ScrollReveal className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {STORY_IMAGES.map((image) => (
                <div
                  key={image.src}
                  className="relative aspect-[3/4] overflow-hidden bg-cream"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 1024px) 45vw, 32vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="lg:col-span-5 lg:pt-3">
            <div className="mx-auto max-w-md space-y-5 lg:mx-0 lg:max-w-none">
              <p className="text-[13px] tracking-wide text-ink-muted">
                Our story begins
              </p>
              <h2 className="font-display text-[1.85rem] leading-[1.18] font-semibold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem]">
                Rooted in the Himalayas, Crafted for Everyday Tables
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                From small mountain farms in Kangra, Kullu, and Kinnaur, every
                jar starts with a traditional family recipe. Hand-cut fruit,
                cold-pressed mustard oil, and a slow sun cure keep homemade
                Pahadi flavour honest — from the hills to your table.
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center bg-forest px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-ivory uppercase transition-colors duration-200 hover:bg-forest-muted"
              >
                Explore More
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
