import { Instagram, Facebook, Youtube } from "lucide-react";
import { NAV_LINKS, SERVICES } from "../data/content";

export default function Footer() {
  return (
    <footer
      className="
        relative bg-ink
        border-t border-ivory/10
        pt-14
        sm:pt-20
        pb-8
        px-5
        sm:px-6
        md:px-10
      "
    >
      <div
        className="
          max-w-[1400px]
          mx-auto
          grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-4
          gap-10
          sm:gap-12
          md:gap-8
        "
      >
        {/* Brand */}

        <div className="md:col-span-1">
          <p
            className="
              display-font
              text-3xl
              sm:text-4xl
              mb-3
              sm:mb-4
            "
          >
            Aranya
          </p>

          <p
            className="
              text-ivory/50
              font-light
              text-sm
              leading-relaxed
              max-w-xs
            "
          >
            Luxury wedding films &amp; photography for couples who want their
            story told like cinema.
          </p>

          <div
            className="
              flex
              gap-5
              mt-6
            "
          >
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              data-cursor-hover
              aria-label="Instagram"
              className="
                text-ivory/50
                hover:text-champagne
                transition-colors
                p-1
              "
            >
              <Instagram size={19} />
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              data-cursor-hover
              aria-label="Facebook"
              className="
                text-ivory/50
                hover:text-champagne
                transition-colors
                p-1
              "
            >
              <Facebook size={19} />
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              data-cursor-hover
              aria-label="YouTube"
              className="
                text-ivory/50
                hover:text-champagne
                transition-colors
                p-1
              "
            >
              <Youtube size={19} />
            </a>
          </div>
        </div>

        {/* Navigation */}

        <div>
          <p className="eyebrow mb-4 sm:mb-5">Navigate</p>

          <ul className="space-y-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-cursor-hover
                  onClick={(e) => {
                    e.preventDefault();

                    document.querySelector(l.href)?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  className="
                    text-sm
                    text-ivory/55
                    hover:text-champagne
                    transition-colors
                    font-light
                  "
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}

        <div>
          <p className="eyebrow mb-4 sm:mb-5">Services</p>

          <ul className="space-y-3">
            {SERVICES.slice(0, 6).map((s) => (
              <li
                key={s.id}
                className="
                  text-sm
                  text-ivory/55
                  font-light
                "
              >
                {s.title}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}

        <div>
          <p className="eyebrow mb-4 sm:mb-5">Contact</p>

          <ul
            className="
              space-y-3
              text-sm
              text-ivory/55
              font-light
            "
          >
            <li>hello@aranyaweddings.com</li>

            <li>+91 98765 43210</li>

            <li>Studio 4, Fort District, Mumbai</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}

      <div
        className="
          max-w-[1400px]
          mx-auto
          mt-12
          sm:mt-16
          pt-6
          sm:pt-8
          border-t
          border-ivory/10
          flex
          flex-col
          sm:flex-row
          justify-between
          items-center
          text-center
          sm:text-left
          gap-3
          sm:gap-4
        "
      >
        <p
          className="
            text-xs
            text-ivory/35
            font-light
          "
        >
          &copy; {new Date().getFullYear()} Aranya Wedding Films. All rights
          reserved.
        </p>

        <p
          className="
            text-xs
            text-ivory/35
            font-light
          "
        >
          Crafted with restraint, in Mumbai.
        </p>
      </div>
    </footer>
  );
}
