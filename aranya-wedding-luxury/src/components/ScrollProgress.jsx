import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
  });

  return (
    <div className="scroll-progress-track h-[2px] sm:h-[2px] md:h-[3px]">
      <motion.div
        className="scroll-progress-fill w-full h-full"
        style={{ scaleX, transformOrigin: "0% 50%" }}
      />
    </div>
  );
}
