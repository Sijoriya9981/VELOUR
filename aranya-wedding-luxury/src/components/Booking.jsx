import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";

const TIME_SLOTS = [
  "10:00 AM",
  "11:30 AM",
  "1:00 PM",
  "2:30 PM",
  "4:00 PM",
  "5:30 PM",
];

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

function buildMonth(cursor) {
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];

  for (let i = 0; i < firstDay; i++) cells.push(null);

  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return cells;
}

export default function Booking() {
  const [cursor, setCursor] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d;
  });

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const today = useMemo(() => new Date(new Date().setHours(0, 0, 0, 0)), []);

  const cells = useMemo(() => buildMonth(cursor), [cursor]);

  const monthLabel = cursor.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const isPast = (day) => {
    if (!day) return false;

    const d = new Date(cursor.getFullYear(), cursor.getMonth(), day);

    return d < today;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section
        id="booking"
        className="
          relative bg-ink
          py-20 sm:py-28 md:py-40
          px-5 sm:px-6 md:px-10
        "
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="
            max-w-lg mx-auto
            text-center
            glass-panel
            p-8 sm:p-12 md:p-16
          "
        >
          <CheckCircle2
            className="mx-auto text-champagne mb-5"
            size={42}
            strokeWidth={1}
          />

          <h3
            className="
            display-font
            text-2xl sm:text-3xl md:text-4xl
            mb-4
          "
          >
            Consultation Requested
          </h3>

          <p
            className="
            text-sm sm:text-base
            text-ivory/65
            font-light
            leading-relaxed
          "
          >
            {selectedDate && selectedTime
              ? `We've noted your preference for ${selectedDate} at ${selectedTime}. `
              : ""}
            A member of our studio will confirm your consultation within 24
            hours.
          </p>

          <button
            data-cursor-hover
            onClick={() => {
              setSubmitted(false);
              setSelectedDate(null);
              setSelectedTime(null);
            }}
            className="btn-magnetic mt-8 w-full sm:w-auto"
          >
            Book Another Slot
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section
      id="booking"
      className="
        relative bg-ink
        py-20 sm:py-28 md:py-40
        px-5 sm:px-6 md:px-10
        overflow-hidden
      "
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-10 sm:mb-16">
          <Reveal>
            <span className="eyebrow">Reserve Your Date</span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2
              className="
              display-font
              font-light
              text-3xl sm:text-4xl md:text-6xl
              mt-4 sm:mt-5
            "
            >
              Book an Appointment
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p
              className="
              text-sm sm:text-base
              text-ivory/60
              font-light
              mt-4 sm:mt-5
              max-w-lg
              mx-auto
            "
            >
              Schedule a private consultation to walk through coverage, packages
              and availability for your celebration.
            </p>
          </Reveal>
        </div>

        <div
          className="
          grid
          lg:grid-cols-2
          gap-8 sm:gap-12 lg:gap-20
        "
        >
          {/* Calendar */}

          <Reveal
            className="
              glass-panel
              p-5 sm:p-8 md:p-10
            "
          >
            <div
              className="
              flex
              items-center
              justify-between
              mb-6 sm:mb-8
            "
            >
              <button
                onClick={() =>
                  setCursor(
                    new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1),
                  )
                }
                className="text-ivory/60 hover:text-champagne"
              >
                <ChevronLeft size={20} />
              </button>

              <h3
                className="
                display-font
                text-lg sm:text-xl
              "
              >
                {monthLabel}
              </h3>

              <button
                onClick={() =>
                  setCursor(
                    new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1),
                  )
                }
                className="text-ivory/60 hover:text-champagne"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-3">
              {WEEKDAYS.map((w, i) => (
                <div
                  key={i}
                  className="
                    text-center
                    text-[10px] sm:text-xs
                    text-ivory/40
                  "
                >
                  {w}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-2">
              {cells.map((day, i) => {
                if (!day) return <div key={i} />;

                const dateStr = `${cursor.toLocaleDateString("en-US", {
                  month: "short",
                })} ${day}, ${cursor.getFullYear()}`;

                const disabled = isPast(day);

                const active = selectedDate === dateStr;

                return (
                  <button
                    key={i}
                    disabled={disabled}
                    onClick={() => setSelectedDate(dateStr)}
                    className={`
                      aspect-square
                      rounded-full
                      text-xs sm:text-sm
                      transition
                      ${
                        disabled
                          ? "text-ivory/15"
                          : active
                            ? "bg-champagne text-ink"
                            : "text-ivory/75 hover:bg-ivory/10"
                      }
                    `}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="hairline-solid my-6 sm:my-8" />

            <p className="eyebrow mb-4">Select a Time</p>

            <div
              className="
              grid
              grid-cols-2
              sm:grid-cols-3
              gap-3
            "
            >
              {TIME_SLOTS.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedTime(t)}
                  className={`
                    py-3
                    text-xs
                    border
                    ${
                      selectedTime === t
                        ? "bg-champagne text-ink border-champagne"
                        : "border-ivory/20 text-ivory/70"
                    }
                  `}
                >
                  {t}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Form */}

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="
                space-y-6 sm:space-y-7
              "
            >
              <div
                className="
                grid
                sm:grid-cols-2
                gap-6
              "
              >
                <BookingField label="Partner 1 Name" id="p1" required />
                <BookingField label="Partner 2 Name" id="p2" required />
                <BookingField
                  label="Email Address"
                  id="email"
                  type="email"
                  required
                />
                <BookingField
                  label="Phone Number"
                  id="phone"
                  type="tel"
                  required
                />
                <BookingField label="Wedding Location" id="location" />
                <BookingField
                  label="Estimated Guest Count"
                  id="guests"
                  type="number"
                />
              </div>

              <button
                type="submit"
                className="
                  btn-magnetic
                  btn-solid
                  w-full
                  justify-center
                  mt-4
                "
              >
                Confirm Consultation Request
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function BookingField({ label, id, type = "text", required = false }) {
  return (
    <div className="field-group">
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        className="field-input"
      />

      <label htmlFor={id} className="field-label">
        {label}
        {required ? " *" : ""}
      </label>
    </div>
  );
}
