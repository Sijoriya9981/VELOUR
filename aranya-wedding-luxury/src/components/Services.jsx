import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { SERVICES } from "../data/content";

export default function Services() {
  return (
    <section
      id="services"
      className="relative bg-smoke py-20 sm:py-24 md:py-32 lg:py-40 px-5 sm:px-6 md:px-10"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 md:gap-6 mb-10 sm:mb-12 md:mb-16">
          <div>
            <Reveal>
              <span className="eyebrow">What We Offer</span>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="display-font font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-4 md:mt-5 leading-tight">
                A Full Creative Suite
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <p className="max-w-md text-sm sm:text-base text-ivory/60 font-light leading-relaxed">
              Every service is built around one production, one couple, one
              story — never a template.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-px bg-transparent lg:bg-ivory/10">
          {SERVICES.map((s, i) => (
            <Reveal
              key={s.id}
              delay={(i % 4) * 0.08}
              className="group relative bg-smoke"
            >
              <div
                data-cursor-hover
                className="relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden cursor-pointer rounded-lg lg:rounded-none"
              >
                <img
                  src={s.img}
                  alt={s.title}
                  className="absolute inset-0 w-full h-full object-cover scale-110 grayscale lg:group-hover:grayscale-0 lg:group-hover:scale-100 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent opacity-90" />

                <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end">
                  <div className="flex items-center justify-between">
                    <h3 className="display-font text-xl sm:text-2xl leading-tight pr-3">
                      {s.title}
                    </h3>

                    <ArrowUpRight
                      size={20}
                      className="shrink-0 text-champagne transition-transform duration-500 lg:group-hover:rotate-45"
                    />
                  </div>

                  {/* Always visible on mobile */}
                  <p className="mt-3 text-sm text-ivory/70 font-light leading-relaxed lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-24 lg:group-hover:opacity-100 transition-all duration-500 overflow-hidden max-h-32 opacity-100">
                    {s.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
