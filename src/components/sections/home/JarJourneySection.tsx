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

function JourneySteps() {
  return (
    <ol className="relative space-y-3">
      <span
        aria-hidden="true"
        className="absolute top-5 bottom-5 left-[1.05rem] border-l-2 border-dashed border-[#8a5a32]/55"
      />
      {STEPS.map((step, index) => (
        <li key={step.title} className="relative flex items-center gap-4">
          <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#6b3e22] text-sm font-semibold text-[#fff8ea]">
            {index + 1}
          </span>
          <div className="min-w-0 flex-1 rounded-[1.35rem] border border-[#e6d3b0] bg-[#fffdf8] px-5 py-3.5">
            <p className="text-[15px] font-semibold text-[#3d2918]">{step.title}</p>
            <p className="mt-0.5 text-sm font-normal leading-snug text-[#6d5c4a]">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function JarJourneySection() {
  const { sections } = useStorefront();
  const section = sections.find((item) => item.key === "journey");
  const title = section?.title || "The Slow Road of a HimSwad Jar";
  const scene = assetUrl("/images/valley-journey.jpg");

  return (
    <section className="journey-scene bg-[#fff8ea]">
      <div className="relative hidden lg:block">
        <img src={scene} alt="" className="block h-auto w-full" />
        <div className="absolute inset-0 grid grid-cols-2 items-center">
          <div className="flex items-center justify-center px-10 pb-16">
            <h2 className="max-w-[16rem] font-display text-4xl leading-[1.15] font-semibold text-[#5c3318] xl:text-5xl">
              {title}
            </h2>
          </div>
          <div className="pr-8 pl-2 xl:pr-16">
            <div className="ml-auto w-full max-w-xl">
              <JourneySteps />
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden">
        <img src={scene} alt="" className="block h-auto w-full" />
        <Container className="space-y-6 py-8">
          <h2 className="max-w-xs font-display text-3xl leading-tight font-semibold text-[#5c3318]">
            {title}
          </h2>
          {section?.description ? (
            <p className="text-sm font-normal leading-relaxed text-[#6d5c4a]">{section.description}</p>
          ) : null}
          <JourneySteps />
        </Container>
      </div>
    </section>
  );
}
