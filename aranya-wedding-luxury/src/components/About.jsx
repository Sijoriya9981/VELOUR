import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Reveal from "./Reveal";

const STATS = [
  { value: 14, suffix: "+", label: "Years Behind the Lens" },
  { value: 320, suffix: "+", label: "Weddings Directed" },
  { value: 26, suffix: "", label: "Countries Shot In" },
  { value: 11, suffix: "", label: "Industry Awards" },
];

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let frame;
    const duration = 1600;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(eased * value));

      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span
      ref={ref}
      className="count-figure text-4xl sm:text-5xl md:text-6xl text-champagne"
    >
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="
        relative bg-ink 
        py-20 sm:py-24 md:py-40 
        px-5 sm:px-6 md:px-10
        overflow-hidden
      "
    >
      <div
        className="
          max-w-[1400px] mx-auto 
          grid lg:grid-cols-12 
          gap-12 sm:gap-16 
          items-center
        "
      >
        {/* Images */}
        <div className="lg:col-span-5 relative">
          <Reveal className="img-frame aspect-[4/5]">
            <img
              src="https://picsum.photos/seed/aranya-about-1/900/1125"
              alt="Founder of Aranya reviewing film negatives at a wedding venue"
              className="w-full h-full object-cover"
            />
          </Reveal>

          <Reveal
            delay={0.2}
            className="
              img-frame aspect-[4/5]
              w-[65%] sm:w-2/3
              absolute
              -bottom-8 sm:-bottom-12
              -right-3 sm:-right-6 md:-right-12
              border-4 border-ink
            "
          >
            <img
              src="https://picsum.photos/seed/aranya-about-2/700/875"
              alt="Detail shot of bridal jewellery and hands"
              className="w-full h-full object-cover"
            />
          </Reveal>
        </div>

        {/* Content */}
        <div className="lg:col-span-7 lg:pl-10">
          <Reveal>
            <span className="eyebrow">The Studio</span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2
              className="
                display-font font-light
                text-3xl sm:text-4xl md:text-6xl
                mt-4 sm:mt-5
                leading-[1.05]
              "
            >
              We don&rsquo;t document weddings.
              <br className="hidden sm:block" />
              <span className="italic text-champagne">We direct them.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p
              className="
                mt-6 sm:mt-8
                text-sm sm:text-base
                text-ivory/70
                leading-relaxed
                max-w-xl
                font-light
              "
            >
              Aranya was founded on a simple belief: a wedding film should feel
              like cinema, not coverage. Our founder began as an editorial
              photographer for luxury fashion houses before turning the same eye
              toward matrimony.
            </p>

            <p
              className="
                mt-4
                text-sm sm:text-base
                text-ivory/70
                leading-relaxed
                max-w-xl
                font-light
              "
            >
              Today our collective of photographers, cinematographers and
              editors travels from Rajasthan&rsquo;s marble courtyards to the
              cliffs of Santorini, carrying one philosophy across every border.
            </p>
          </Reveal>

          <div className="hairline my-8 sm:my-12" />

          {/* Stats */}
          <div
            className="
              grid 
              grid-cols-2
              sm:grid-cols-4
              gap-x-5
              gap-y-8
            "
          >
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.1,
                  duration: 0.7,
                }}
              >
                <Counter value={s.value} suffix={s.suffix} />

                <p
                  className="
                    text-[10px]
                    sm:text-xs
                    tracking-wide
                    text-ivory/50
                    mt-2
                    uppercase
                    leading-relaxed
                  "
                >
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
