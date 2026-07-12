import { Check } from "lucide-react";
import Reveal from "./Reveal";
import { PACKAGES } from "../data/content";

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="
        relative
        bg-smoke
        py-20
        sm:py-28
        md:py-40
        px-5
        sm:px-6
        md:px-10
      "
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Heading */}

        <div
          className="
            text-center
            mb-10
            sm:mb-16
          "
        >
          <Reveal>
            <span className="eyebrow">Investment</span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2
              className="
                display-font
                font-light
                text-3xl
                sm:text-4xl
                md:text-6xl
                mt-4
                sm:mt-5
              "
            >
              Curated Packages
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p
              className="
                text-ivory/60
                font-light
                mt-4
                sm:mt-5
                max-w-lg
                mx-auto
                text-sm
                sm:text-base
                leading-relaxed
              "
            >
              Every package is a starting point — final scope is shaped around
              your venue, your timeline and your story.
            </p>
          </Reveal>
        </div>

        {/* Packages */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-3
            gap-0
            border
            border-ivory/15
          "
        >
          {PACKAGES.map((pkg, i) => (
            <Reveal
              key={pkg.id}
              delay={i * 0.1}
              className={`
                p-6
                sm:p-10
                md:p-12
                flex
                flex-col

                ${
                  pkg.featured
                    ? `
                      bg-maroon/30
                      lg:scale-[1.04]
                      relative
                      z-10
                    `
                    : "bg-ink"
                }


                ${
                  i > 0
                    ? `
                      border-t
                      lg:border-t-0
                      lg:border-l
                      border-ivory/15
                    `
                    : ""
                }

              `}
            >
              {pkg.featured && (
                <span
                  className="
                    eyebrow
                    text-champagne
                    mb-4
                    self-start
                  "
                >
                  Most Requested
                </span>
              )}

              <h3
                className="
                  display-font
                  text-2xl
                  sm:text-3xl
                "
              >
                {pkg.name}
              </h3>

              <p
                className="
                  text-ivory/50
                  text-sm
                  font-light
                  mt-1
                "
              >
                {pkg.tagline}
              </p>

              <p
                className="
                  display-font
                  text-3xl
                  text-champagne
                  mt-5
                  sm:mt-6
                "
              >
                {pkg.price}
              </p>

              <div
                className="
                  hairline-solid
                  my-6
                  sm:my-8
                "
              />

              <ul
                className="
                  space-y-3
                  sm:space-y-4
                  flex-1
                "
              >
                {pkg.features.map((f) => (
                  <li
                    key={f}
                    className="
                      flex
                      items-start
                      gap-3
                      text-sm
                      text-ivory/75
                      font-light
                      leading-relaxed
                    "
                  >
                    <Check
                      size={16}
                      className="
                        text-champagne
                        mt-0.5
                        shrink-0
                      "
                    />

                    {f}
                  </li>
                ))}
              </ul>

              <button
                data-cursor-hover
                onClick={() =>
                  document.querySelector("#booking")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className={`
                  btn-magnetic
                  mt-8
                  sm:mt-10
                  w-full
                  justify-center

                  ${pkg.featured ? "btn-solid" : ""}

                `}
              >
                Enquire Now
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
