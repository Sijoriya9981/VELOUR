import {
  Award,
  Clapperboard,
  Compass,
  Heart,
  Sparkles,
  Users,
} from "lucide-react";
import Reveal from "./Reveal";

const POINTS = [
  {
    icon: Award,
    title: "14 Years of Experience",
    desc: "A collective with over a decade documenting India's most storied weddings.",
  },
  {
    icon: Sparkles,
    title: "Award-Winning Photography",
    desc: "Recognised by international wedding photography guilds for editorial excellence.",
  },
  {
    icon: Clapperboard,
    title: "Cinematic Storytelling",
    desc: "Films directed with the pacing and colour grade of a theatrical release.",
  },
  {
    icon: Heart,
    title: "Premium Editing",
    desc: "Every frame hand-graded by our in-house editorial team — never a preset.",
  },
  {
    icon: Compass,
    title: "Destination Coverage",
    desc: "From Rajasthan to the Amalfi Coast, we build the trip around your day.",
  },
  {
    icon: Users,
    title: "A Personalised Experience",
    desc: "One dedicated producer from first call to final delivery — never a call centre.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative bg-ink py-16 sm:py-20 md:py-28 lg:py-40 px-4 sm:px-6 md:px-10">
      <div className="max-w-[1400px] mx-auto">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14 md:mb-16">
          <Reveal>
            <span className="eyebrow">The Difference</span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="display-font font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-4 sm:mt-5 leading-tight">
              Why Choose Aranya
            </h2>
          </Reveal>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {POINTS.map((point, i) => {
            const Icon = point.icon;

            return (
              <Reveal key={point.title} delay={i * 0.08} className="h-full">
                <div
                  data-cursor-hover
                  className="
                    h-full
                    bg-smoke
                    border border-ivory/10
                    rounded-xl
                    p-6
                    sm:p-7
                    md:p-8
                    transition-all
                    duration-500
                    hover:border-champagne/40
                    hover:-translate-y-2
                    hover:shadow-2xl
                    group
                  "
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-champagne/10 flex items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-champagne/20">
                    <Icon
                      size={28}
                      strokeWidth={1.5}
                      className="text-champagne sm:w-8 sm:h-8"
                    />
                  </div>

                  <h3 className="display-font text-xl sm:text-2xl mb-3 leading-snug">
                    {point.title}
                  </h3>

                  <p className="text-ivory/65 text-sm sm:text-base font-light leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
