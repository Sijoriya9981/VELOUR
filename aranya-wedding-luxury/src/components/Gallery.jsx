import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import { GALLERY_CATEGORIES, GALLERY_IMAGES } from "../data/content";

export default function Gallery() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filtered = useMemo(
    () =>
      active === "All"
        ? GALLERY_IMAGES
        : GALLERY_IMAGES.filter((g) => g.category === active),
    [active],
  );

  const openAt = (i) => setLightbox(i);

  const close = () => setLightbox(null);

  const next = () => setLightbox((i) => (i + 1) % filtered.length);

  const prev = () =>
    setLightbox((i) => (i - 1 + filtered.length) % filtered.length);

  return (
    <section
      id="gallery"
      className="
        relative bg-ink
        py-20
        sm:py-28
        md:py-40
        px-5
        sm:px-6
        md:px-10
        overflow-hidden
      "
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Heading */}

        <div
          className="
            text-center
            mb-10
            sm:mb-12
          "
        >
          <Reveal>
            <span className="eyebrow">The Portfolio</span>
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
              Stories, Stilled
            </h2>
          </Reveal>
        </div>

        {/* Categories */}

        <Reveal
          delay={0.15}
          className="
            flex
            flex-wrap
            justify-center
            gap-2
            sm:gap-3
            mb-10
            sm:mb-14
          "
        >
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              data-cursor-hover
              onClick={() => setActive(cat)}
              className={`
                px-4
                sm:px-5
                py-2
                text-[0.62rem]
                sm:text-[0.68rem]
                tracking-[0.15em]
                uppercase
                border
                transition-colors
                duration-300

                ${
                  active === cat
                    ? "bg-champagne text-ink border-champagne"
                    : "border-ivory/25 text-ivory/60 hover:border-champagne hover:text-champagne"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        {/* Gallery Grid */}

        <motion.div
          layout
          className="
            columns-2
            sm:columns-2
            md:columns-3
            gap-3
            sm:gap-4
            space-y-3
            sm:space-y-4
          "
        >
          <AnimatePresence>
            {filtered.map((g, i) => (
              <motion.div
                layout
                key={g.id}
                initial={{
                  opacity: 0,
                  scale: 0.96,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.96,
                }}
                transition={{
                  duration: 0.5,
                }}
                className="
                  img-frame
                  break-inside-avoid
                  cursor-pointer
                "
                data-cursor-hover
                onClick={() => openAt(i)}
              >
                <img
                  src={g.img}
                  alt={g.caption}
                  loading="lazy"
                  className="w-full"
                />

                <div
                  className="
                    absolute
                    bottom-0
                    left-0
                    right-0
                    p-3
                    sm:p-4
                  "
                >
                  <p
                    className="
                      text-[10px]
                      sm:text-xs
                      tracking-wide
                      text-ivory/90
                      uppercase
                    "
                  >
                    {g.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}

      <AnimatePresence>
        {lightbox !== null && filtered[lightbox] && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="
              fixed
              inset-0
              z-[100]
              bg-ink/97
              flex
              items-center
              justify-center
              px-3
              sm:px-4
            "
          >
            <button
              onClick={close}
              className="
                absolute
                top-4
                right-4
                sm:top-6
                sm:right-6
                text-ivory/70
                hover:text-champagne
              "
              aria-label="Close preview"
            >
              <X size={26} className="sm:w-[30px] sm:h-[30px]" />
            </button>

            <button
              onClick={prev}
              className="
                absolute
                left-2
                sm:left-4
                md:left-10
                text-ivory/50
                hover:text-champagne
              "
              aria-label="Previous image"
            >
              <ChevronLeft size={30} className="sm:w-[34px] sm:h-[34px]" />
            </button>

            <button
              onClick={next}
              className="
                absolute
                right-2
                sm:right-4
                md:right-10
                text-ivory/50
                hover:text-champagne
              "
              aria-label="Next image"
            >
              <ChevronRight size={30} className="sm:w-[34px] sm:h-[34px]" />
            </button>

            <motion.div
              key={filtered[lightbox].id}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
              }}
              className="
                max-w-4xl
                w-full
              "
            >
              <img
                src={filtered[lightbox].img}
                alt={filtered[lightbox].caption}
                className="
                  w-full
                  max-h-[75vh]
                  sm:max-h-[80vh]
                  object-contain
                  mx-auto
                "
              />

              <p
                className="
                  text-center
                  eyebrow
                  mt-4
                  sm:mt-6
                "
              >
                {filtered[lightbox].caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
