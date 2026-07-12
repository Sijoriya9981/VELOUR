import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Disable cursor on touch devices / mobile
    if (
      typeof window === "undefined" ||
      window.matchMedia("(hover: none)").matches ||
      window.innerWidth < 768
    ) {
      return;
    }

    const move = (e) => {
      pos.current = {
        x: e.clientX,
        y: e.clientY,
      };

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)
           translate(-50%, -50%)`;
      }
    };

    const onEnter = (e) => {
      const target = e.target.closest?.("[data-cursor-hover]");

      if (target) {
        dotRef.current?.classList.add("cursor-hovering");

        ringRef.current?.classList.add("cursor-hovering");
      }
    };

    const onLeave = (e) => {
      const target = e.target.closest?.("[data-cursor-hover]");

      if (target) {
        dotRef.current?.classList.remove("cursor-hovering");

        ringRef.current?.classList.remove("cursor-hovering");
      }
    };

    let raf;

    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.15;

      ring.current.y += (pos.current.y - ring.current.y) * 0.15;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)
           translate(-50%, -50%)`;
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", move, { passive: true });

    document.addEventListener("mouseover", onEnter);

    document.addEventListener("mouseout", onLeave);

    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", move);

      document.removeEventListener("mouseover", onEnter);

      document.removeEventListener("mouseout", onLeave);

      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="
          custom-cursor
          hidden
          md:block
        "
      />

      <div
        ref={ringRef}
        className="
          custom-cursor-ring
          hidden
          md:block
        "
      />
    </>
  );
}
