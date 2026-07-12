import { useEffect, useState } from "react";

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 1900);

    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`
        loader-screen
        ${hidden ? "loader-hidden" : ""}
        px-5
      `}
      aria-hidden={hidden}
    >
      <div
        className="
          flex
          flex-col
          items-center
          text-center
          w-full
        "
      >
        <span
          className="
            loader-mark
            text-center
            text-[2.4rem]
            sm:text-[3rem]
            md:text-[4rem]
          "
        >
          Aranya
        </span>

        <div
          className="
            loader-bar
            w-[160px]
            sm:w-[220px]
            mt-6
            sm:mt-7
          "
        >
          <div className="loader-bar-fill" />
        </div>

        <span
          className="
            eyebrow
            mt-4
            text-[0.55rem]
            sm:text-[0.68rem]
            tracking-[0.25em]
            sm:tracking-[0.35em]
          "
        >
          Wedding Films &amp; Photography
        </span>
      </div>
    </div>
  );
}
