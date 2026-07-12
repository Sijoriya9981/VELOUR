import { Instagram as InstagramIcon } from "lucide-react";
import Reveal from "./Reveal";
import { INSTAGRAM_IMAGES } from "../data/content";

export default function Instagram() {
  return (
    <section
      className="
        relative
        bg-smoke
        py-16
        sm:py-24
        md:py-32
        overflow-hidden
      "
    >
      <div
        className="
          max-w-[1400px]
          mx-auto
          px-5
          sm:px-6
          md:px-10
          flex
          flex-col
          sm:flex-row
          items-start
          sm:items-center
          justify-between
          gap-5
          mb-8
          sm:mb-10
        "
      >
        <Reveal
          className="
            flex
            items-center
            gap-3
          "
        >
          <InstagramIcon
            className="text-champagne"
            size={20}
            strokeWidth={1.3}
          />

          <h3
            className="
              display-font
              text-xl
              sm:text-2xl
              md:text-3xl
            "
          >
            @aranyaweddings
          </h3>
        </Reveal>

        <Reveal delay={0.1}>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            data-cursor-hover
            className="
              text-xs
              tracking-[0.15em]
              uppercase
              text-champagne
              hover:text-ivory
              transition-colors
              inline-block
            "
          >
            Follow
          </a>
        </Reveal>
      </div>

      <div className="overflow-hidden">
        <div className="marquee-track">
          {[...INSTAGRAM_IMAGES, ...INSTAGRAM_IMAGES].map((img, i) => (
            <div
              key={i}
              data-cursor-hover
              className="
                img-frame
                w-[150px]
                h-[150px]
                xs:w-[180px]
                xs:h-[180px]
                sm:w-[220px]
                sm:h-[220px]
                md:w-[280px]
                md:h-[280px]
                shrink-0
                mx-1
                sm:mx-1.5
              "
            >
              <img
                src={img}
                alt="Wedding moment shared on Instagram"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
