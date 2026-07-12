import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import { FAQS } from "../data/content";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="
        relative bg-smoke
        py-20 sm:py-28 md:py-40
        px-5 sm:px-6 md:px-10
        overflow-hidden
      "
    >
      <div className="max-w-3xl mx-auto">
        <div
          className="
            text-center
            mb-10
            sm:mb-16
          "
        >
          <Reveal>
            <span className="eyebrow">Good to Know</span>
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
                leading-tight
              "
            >
              Frequently Asked
            </h2>
          </Reveal>
        </div>

        <div className="border-t border-ivory/15">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;

            return (
              <Reveal
                key={item.q}
                delay={i * 0.05}
                className="
                  border-b
                  border-ivory/15
                "
              >
                <button
                  data-cursor-hover
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="
                    w-full
                    flex
                    items-center
                    justify-between
                    gap-4
                    sm:gap-6
                    py-5
                    sm:py-7
                    text-left
                  "
                  aria-expanded={isOpen}
                >
                  <span
                    className="
                      display-font
                      text-lg
                      sm:text-xl
                      md:text-2xl
                      font-light
                      leading-snug
                      pr-2
                    "
                  >
                    {item.q}
                  </span>

                  <Plus
                    size={18}
                    className={`
                      shrink-0
                      text-champagne
                      transition-transform
                      duration-500
                      sm:w-5
                      sm:h-5
                      ${isOpen ? "rotate-45" : ""}
                    `}
                  />
                </button>

                <div
                  className={`
                    accordion-panel
                    ${isOpen ? "open" : ""}
                  `}
                >
                  <div>
                    <p
                      className="
                        text-sm
                        sm:text-base
                        text-ivory/65
                        font-light
                        leading-relaxed
                        pb-5
                        sm:pb-7
                        max-w-2xl
                      "
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
