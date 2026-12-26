import { Reveal } from "@/components/reveal";
import { ButtonArrow } from "@/components/ui/nova-button";
import { BLOG_HREF } from "@/lib/nav";

export function Blog() {
  return (
    <section id="resources" className="py-20 sm:py-28">
      <div className="container-column">
        <Reveal as="h2" className="text-h2">
          Notes from the build
        </Reveal>

        <Reveal delay={50} className="mt-10">
          <a
            href={BLOG_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-card bg-surface p-8 shadow-card transition-shadow duration-150 hover:shadow-float"
          >
            <h3 className="text-h3 text-balance">
              SEO issues on personal websites: data from 365 audits
            </h3>
            <p className="mt-3 max-w-[60ch] text-lead text-ink-60">
              What a free SEO audit found on 365 homepages, and the most common
              problems.
            </p>
            <span className="mt-6 inline-flex min-h-11 items-center gap-2 text-body font-medium">
              Read on Marlo
              <ButtonArrow />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
