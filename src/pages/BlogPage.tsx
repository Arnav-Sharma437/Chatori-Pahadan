import { DocumentTitle } from "@/components/DocumentTitle";
import Image from "@/components/ui/AppImage";
import Link from "@/components/ui/AppLink";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";

const ARTICLES = [
  {
    slug: "21-day-kangra-sun-cure",
    tag: "Craft & Tradition",
    title: "Why We Sun-Cure Every Achaar Jar for 21 Days in Kangra",
    excerpt:
      "How winter sunlight, glass martabans, and unrefined Kachi Ghani mustard oil create depth without a drop of synthetic vinegar.",
    image: "/images/hero-himalayan-pantry.jpg",
    readTime: "4 min read",
  },
  {
    slug: "foraging-lingri-and-guchhi",
    tag: "Mountain Forage",
    title: "Spring Snowmelt: Foraging Wild Lingri & Guchhi in Tirthan",
    excerpt:
      "Inside the brief spring window when local mountain families gather fiddlehead ferns and honeycomb morels above 2,000 metres.",
    image: "/images/achaar-jar-hero.jpg",
    readTime: "5 min read",
  },
  {
    slug: "kinnauri-apricots-and-buransh",
    tag: "Orchard Notes",
    title: "From Kinnauri Khumani to Chamba Buransh Honey",
    excerpt:
      "Pairing high-altitude orchard chutneys and rhododendron-infused raw honey with everyday parathas and winter cheeses.",
    image: "/images/chutney-preserves.jpg",
    readTime: "3 min read",
  },
];

export function BlogPage() {
  return (
    <>
      <DocumentTitle
        title="Blog"
        description="Stories from Himachal Pradesh — sun-curing traditions, mountain foraging, and Pahadi recipes from HimSwad."
      />
      <section className="border-b border-parchment bg-cream/55 py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-[0.22em] text-chilli uppercase">
              HimSwad Journal
            </p>
            <h1 className="font-display text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-6xl">
              Notes from the Himachal Kitchen
            </h1>
            <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
              Stories of heirloom recipes, seasonal mountain foraging, and the
              women-led kitchens behind every HimSwad jar.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            {ARTICLES.map((article, idx) => (
              <ScrollReveal key={article.slug} delay={idx * 0.08} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-parchment bg-cream/35 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-cream">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between pt-5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-forest uppercase">
                        <span>{article.tag}</span>
                        <span className="text-ink-muted">{article.readTime}</span>
                      </div>
                      <h2 className="font-display text-2xl leading-snug font-semibold text-ink">
                        {article.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-parchment pt-4">
                      <Link
                        href="/shop"
                        className="text-xs font-semibold tracking-wider text-chilli uppercase hover:underline"
                      >
                        Explore Related Jars →
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
