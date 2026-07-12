import { Phone } from "lucide-react";

export default function CallButton() {
  return (
    <a
      href="tel:+919876543210"
      data-cursor-hover
      aria-label="Call the studio"
      className="
        fab
        fixed
        z-40

        bottom-20
        right-4

        sm:bottom-24
        sm:right-6

        md:bottom-8
        md:right-28

        w-11
        h-11

        sm:w-[54px]
        sm:h-[54px]

        bg-champagne
        text-ink

        flex
        items-center
        justify-center

        shadow-lg
      "
    >
      <Phone size={18} className="sm:w-5 sm:h-5" fill="currentColor" />
    </a>
  );
}
