import { createFileRoute } from "@tanstack/react-router";
import { credits, stills, thumb } from "@/data/images";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/credits")({
  head: () => ({
    meta: [
      { title: "Photo credits — 11:11 Pictures" },
      { name: "description", content: "Credits for the demo photography used on this site." },
    ],
  }),
  component: CreditsComponent,
});

function CreditsComponent() {
  return (
    <div className="min-h-[100svh] bg-warm-black px-5 pb-28 pt-28 sm:pt-36 md:px-10 md:pt-44">
      <Reveal>
        <p className="text-meta text-amber">Credits</p>
        <h1 className="text-h1 mt-4 max-w-3xl text-cream">Demo photography.</h1>
        <p className="text-body-lg mt-5 max-w-2xl text-cream/65">
          The stills on this site are placeholder images from free stock libraries, used under the
          Unsplash Licence. They will be replaced by 11:11 production stills. Thank you to the
          photographers below.
        </p>
      </Reveal>

      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {credits.map((c, i) => (
          <Reveal key={c.key} as="li" delay={(i % 3) * 0.06}>
            <a
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className="group block overflow-hidden rounded-sm border border-border bg-obsidian transition-colors duration-300 hover:border-amber/60"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={thumb(stills[c.key])}
                  alt=""
                  width={960}
                  height={540}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-cinema)] group-hover:scale-105"
                />
              </div>
              <div className="flex items-baseline justify-between gap-4 p-4">
                <span className="text-sm text-cream">{c.photographer}</span>
                <span className="text-meta text-taupe group-hover:text-amber">{c.source} ↗</span>
              </div>
            </a>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
