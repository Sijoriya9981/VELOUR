import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { STORIES } from "../data/content";

export default function Stories() {
  return (
    <section
      id="stories"
      className="relative bg-smoke py-20 sm:py-24 md:py-32 lg:py-40 px-5 sm:px-6 md:px-10"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <Reveal>
            <span className="eyebrow">Featured Films</span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="display-font font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-4 md:mt-5 leading-tight">
              Wedding Stories
            </h2>
          </Reveal>
        </div>

        <div className="space-y-16 sm:space-y-20 md:space-y-28 lg:space-y-40">
          {STORIES.map((story, i) => {
            const reverse = i % 2 === 1;

            return (
              <div
                key={story.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-16 items-center ${
                  reverse ? "lg:[direction:rtl]" : ""
                }`}
              >
                {/* Image */}
                <Reveal
                  className={`lg:col-span-7 img-frame aspect-[16/10] rounded-lg overflow-hidden [direction:ltr] ${
                    reverse ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={story.img}
                    alt={`${story.names} — ${story.location}`}
                    className="w-full h-full object-cover"
                  />
                </Reveal>

                {/* Content */}
                <div
                  className={`lg:col-span-5 [direction:ltr] ${
                    reverse ? "lg:order-1" : ""
                  }`}
                >
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="count-figure text-champagne/40 text-5xl sm:text-6xl md:text-7xl"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </motion.span>

                  <Reveal delay={0.1}>
                    <h3 className="display-font font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-2 leading-tight">
                      {story.names}
                    </h3>
                  </Reveal>

                  <Reveal delay={0.15}>
                    <p className="eyebrow mt-3 md:mt-4">{story.location}</p>
                  </Reveal>

                  <Reveal delay={0.2}>
                    <p className="mt-5 md:mt-6 text-sm sm:text-base text-ivory/70 font-light leading-relaxed max-w-md">
                      {story.story}
                    </p>
                  </Reveal>

                  <Reveal delay={0.25}>
                    <button
                      data-cursor-hover
                      className="btn-magnetic mt-6 md:mt-8 w-full sm:w-auto text-[0.65rem] py-3.5 px-6"
                    >
                      Watch the Film
                    </button>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
