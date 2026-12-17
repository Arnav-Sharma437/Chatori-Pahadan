import { Container } from "@/components/ui/Container";
import { useStorefront } from "@/components/store/StorefrontProvider";
import { assetUrl } from "@/lib/assetUrl";

const STEPS = [
  {
    title: "Gathered in the valley",
    detail: "Chillies, fruit, and herbs come from Kangra and Chamba farms, not a cold store.",
  },
  {
    title: "Cut and spiced by hand",
    detail: "Each batch is chopped, salted, and folded with cold-pressed mustard oil.",
  },
  {
    title: "Left in the winter sun",
    detail: "The jars sit through a long sun-cure so the flavour deepens on its own.",
  },
  {
    title: "Sealed without shortcuts",
    detail: "No synthetic vinegar, no colour, and no rush to get the lid on.",
  },
  {
    title: "Sent from the kitchen",
    detail: "Cushioned glass, labelled in the valley, and packed for the road.",
  },
];

export function JarJourneySection() {
  const { sections } = useStorefront();
  const section = sections.find((item) => item.key === "journey");
  const title = section?.title || "The Slow Road of a HimSwad Jar";

  return (
    <section className="journey-scene relative overflow-hidden bg-[#fff8ea]">
      <img
        src={assetUrl("/images/valley-journey.jpg")}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left"
      />
      <Container className="relative grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:py-20">
        <div className="max-w-sm">
          <h2 className="font-display text-3xl leading-tight font-semibold text-ink sm:text-5xl">
            {title}
          </h2>
          {section?.description ? (
            <p className="mt-4 max-w-xs text-sm font-normal leading-relaxed text-ink">
              {section.description}
            </p>
          ) : null}
        </div>
        <ol className="relative space-y-3">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-ivory/92 px-3 py-3 shadow-sm"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-pine text-sm font-semibold text-ivory">
                {index + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{step.title}</p>
                <p className="mt-0.5 text-xs font-normal leading-relaxed text-ink">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
