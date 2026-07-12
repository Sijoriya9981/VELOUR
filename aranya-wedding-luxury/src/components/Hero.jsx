import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

const HERO_IMG = "https://picsum.photos/seed/aranya-hero/1920/1200";

const headline = "Love, Directed".split(" ");

export default function Hero() {
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();

  const y = useTransform(scrollYProgress, [0, 0.3], [0, 160]);

  const scale = useTransform(scrollYProgress, [0, 0.3], [1.12, 1.28]);

  const opacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 300);

    return () => clearTimeout(t);
  }, []);

  const scrollTo = (href) =>
    document.querySelector(href)?.scrollIntoView({
      behavior: "smooth",
    });

  return (
    <section
      id="home"
      className="
        relative
        min-h-[100svh]
        h-[100svh]
        w-full
        overflow-hidden
        bg-ink
      "
    >
      {/* Veil Reveal */}

      <div
        className={`
          veil-curtain
          ${open ? "veil-open" : ""}
        `}
      />

      {/* Background */}

      <motion.div
        style={{
          y,
          scale,
          opacity,
        }}
        className="
          absolute
          inset-0
        "
      >
        <img
          src={HERO_IMG}
          alt="Bride and groom silhouetted at golden hour beneath a floral mandap"
          className="
            w-full
            h-full
            object-cover
            object-center
            sm:object-center
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-b
            from-ink/80
            via-ink/30
            to-ink
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-r
            from-ink/60
            via-transparent
            to-ink/50
          "
        />
      </motion.div>

      {/* Content */}

      <div
        className="
          relative
          z-10
          h-full
          flex
          flex-col
          items-center
          justify-center
          text-center
          px-5
          sm:px-6
          md:px-10
          pt-10
        "
      >
        <motion.span
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.5,
            duration: 0.8,
          }}
          className="
            eyebrow
            mb-5
            sm:mb-6
            text-center
          "
        >
          Luxury Wedding Films &amp; Photography
        </motion.span>

        <h1
          className="
            display-font
            font-light
            text-[15vw]
            xs:text-[13vw]
            sm:text-[11vw]
            md:text-[7.5vw]
            leading-[0.95]
            flex
            flex-wrap
            justify-center
            gap-x-3
            sm:gap-x-6
            overflow-hidden
          "
        >
          {headline.map((word, i) => (
            <span
              key={word}
              className="
                overflow-hidden
                py-1
                sm:py-2
              "
            >
              <motion.span
                initial={{
                  y: "110%",
                }}
                animate={{
                  y: 0,
                }}
                transition={{
                  duration: 1.1,
                  delay: 1.7 + i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="
                  inline-block
                  italic
                "
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 2.4,
            duration: 1,
          }}
          className="
            mt-5
            sm:mt-7
            max-w-xs
            sm:max-w-md
            text-ivory/75
            font-light
            text-sm
            sm:text-base
            md:text-lg
            leading-relaxed
          "
        >
          Cinematic wedding stories, crafted at royal palaces and far horizons,
          for two lives becoming one.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 2.7,
            duration: 0.9,
          }}
          className="
            mt-8
            sm:mt-10
            flex
            flex-col
            sm:flex-row
            gap-3
            sm:gap-4
            w-full
            sm:w-auto
            px-4
            sm:px-0
          "
        >
          <button
            data-cursor-hover
            onClick={() => scrollTo("#booking")}
            className="
              btn-magnetic
              btn-solid
              w-full
              sm:w-auto
            "
          >
            Book Appointment
          </button>

          <button
            data-cursor-hover
            onClick={() => scrollTo("#gallery")}
            className="
              btn-magnetic
              w-full
              sm:w-auto
            "
          >
            View Portfolio
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 3,
          duration: 1,
        }}
        className="
          absolute
          bottom-5
          sm:bottom-8
          left-1/2
          -translate-x-1/2
          z-10
          flex
          flex-col
          items-center
          gap-2
          text-ivory/60
        "
      >
        <span
          className="
            eyebrow
            !text-[0.55rem]
            sm:!text-[0.6rem]
          "
        >
          Scroll
        </span>

        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
          }}
        >
          <ArrowDown size={15} />
        </motion.div>
      </motion.div>
    </section>
  );
}
