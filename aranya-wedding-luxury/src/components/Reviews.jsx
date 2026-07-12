import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Reveal from "./Reveal";
import { REVIEWS } from "../data/content";

export default function Reviews() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setIndex((i) => (i + 1) % REVIEWS.length),
      6000,
    );
    return () => clearInterval(t);
  }, []);

  const review = REVIEWS[index];

  return (
    <section
      id="reviews"
      className="relative bg-ink py-20 sm:py-24 md:py-32 lg:py-40 px-5 sm:px-6 md:px-10"
    >
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <span className="eyebrow">Kind Words</span>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="display-font font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-4 sm:mt-5 mb-10 md:mb-16 leading-tight">
            From Our Couples
          </h2>
        </Reveal>

        <Quote
          className="mx-auto text-champagne/40 mb-5 md:mb-6"
          size={30}
          strokeWidth={1.3}
        />

        <div className="min-h-[320px] sm:min-h-[280px] md:min-h-[260px] flex items-center justify-center px-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <p className="display-font italic text-xl sm:text-2xl md:text-3xl leading-relaxed text-ivory/90 px-2">
                &ldquo;{review.review}&rdquo;
              </p>

              <div className="mt-8 flex flex-col items-center gap-3">
                <img
                  src={review.img}
                  alt={review.names}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border border-champagne/30"
                />

                <p className="text-sm sm:text-base tracking-wide">
                  {review.names}
                </p>

                <p className="text-[11px] sm:text-xs text-champagne uppercase tracking-[0.15em] text-center">
                  {review.location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4 sm:gap-6 mt-8 sm:mt-10 md:mt-12">
          <button
            data-cursor-hover
            onClick={() =>
              setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)
            }
            className="p-2 text-ivory/50 hover:text-champagne transition-colors"
            aria-label="Previous review"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="flex gap-2">
            {REVIEWS.map((r, i) => (
              <button
                key={r.id}
                aria-label={`Go to review ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === index ? "bg-champagne w-7" : "bg-ivory/25 w-1.5"
                }`}
              />
            ))}
          </div>

          <button
            data-cursor-hover
            onClick={() => setIndex((i) => (i + 1) % REVIEWS.length)}
            className="p-2 text-ivory/50 hover:text-champagne transition-colors"
            aria-label="Next review"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
