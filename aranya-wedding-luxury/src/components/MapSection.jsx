import { Mail, MapPin, Phone } from "lucide-react";
import Reveal from "./Reveal";

export default function MapSection() {
  return (
    <section
      className="
        relative
        bg-ink
        px-5
        sm:px-6
        md:px-10
        py-20
        sm:py-28
        md:py-40
      "
    >
      <div
        className="
          max-w-[1400px]
          mx-auto
          grid
          grid-cols-1
          lg:grid-cols-12
          gap-0
          border
          border-ivory/15
        "
      >
        {/* Map */}

        <Reveal
          className="
            lg:col-span-7
            aspect-[4/3]
            sm:aspect-[16/10]
            lg:aspect-auto
          "
        >
          <iframe
            title="Aranya Wedding Studio Location"
            src="https://maps.google.com/maps?q=Fort%20District%2C%20Mumbai%2C%20India&t=&z=14&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{
              border: 0,
              filter: "grayscale(1) invert(0.92) contrast(0.9)",
              minHeight: "300px",
            }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="
              min-h-[300px]
              sm:min-h-[360px]
            "
          />
        </Reveal>

        {/* Details */}

        <Reveal
          delay={0.15}
          className="
            lg:col-span-5
            p-6
            sm:p-10
            md:p-14
            flex
            flex-col
            justify-center
            bg-smoke
          "
        >
          <span className="eyebrow">Visit the Studio</span>

          <h3
            className="
              display-font
              font-light
              text-2xl
              sm:text-3xl
              md:text-4xl
              mt-4
              mb-6
              sm:mb-8
              leading-tight
            "
          >
            Where Every Story Begins
          </h3>

          <div
            className="
              space-y-5
              sm:space-y-6
            "
          >
            <div
              className="
                flex
                items-start
                gap-3
                sm:gap-4
              "
            >
              <MapPin
                className="
                  text-champagne
                  shrink-0
                  mt-1
                "
                size={19}
              />

              <p
                className="
                  text-ivory/70
                  font-light
                  text-sm
                  sm:text-base
                  leading-relaxed
                "
              >
                Studio 4, Fort District,
                <br />
                Mumbai, Maharashtra, India
              </p>
            </div>

            <div
              className="
                flex
                items-start
                gap-3
                sm:gap-4
              "
            >
              <Phone
                className="
                  text-champagne
                  shrink-0
                  mt-1
                "
                size={19}
              />

              <p
                className="
                  text-ivory/70
                  font-light
                  text-sm
                  sm:text-base
                "
              >
                +91 98765 43210
              </p>
            </div>

            <div
              className="
                flex
                items-start
                gap-3
                sm:gap-4
              "
            >
              <Mail
                className="
                  text-champagne
                  shrink-0
                  mt-1
                "
                size={19}
              />

              <p
                className="
                  text-ivory/70
                  font-light
                  text-sm
                  sm:text-base
                "
              >
                hello@aranyaweddings.com
              </p>
            </div>
          </div>

          <div
            className="
              hairline-solid
              my-6
              sm:my-8
            "
          />

          <p
            className="
              text-[11px]
              sm:text-xs
              text-ivory/40
              font-light
              tracking-wide
              uppercase
              leading-relaxed
            "
          >
            By appointment only, Monday – Saturday
          </p>
        </Reveal>
      </div>
    </section>
  );
}
