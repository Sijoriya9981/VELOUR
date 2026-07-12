import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 800);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          data-cursor-hover
          aria-label="Back to top"
          className="
            fab
            fixed
            bottom-4 left-4
            sm:bottom-6 sm:left-6
            z-40

            w-11 h-11
            sm:w-[54px] sm:h-[54px]

            bg-ivory/10
            border
            border-ivory/25
            text-ivory
            backdrop-blur

            flex
            items-center
            justify-center

            hover:bg-ivory/20
            transition-colors
          "
        >
          <ArrowUp size={18} className="sm:w-5 sm:h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
