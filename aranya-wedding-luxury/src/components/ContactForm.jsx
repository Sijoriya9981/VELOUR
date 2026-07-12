import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';

const EVENT_TYPES = [
  'Wedding',
  'Pre-Wedding',
  'Engagement',
  'Destination Wedding',
  'Other',
];

const INITIAL = {
  name: '',
  email: '',
  phone: '',
  weddingDate: '',
  location: '',
  eventType: EVENT_TYPES[0],
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (key) => (e) =>
    setForm((f) => ({
      ...f,
      [key]: e.target.value,
    }));

  const validate = () => {
    const next = {};

    if (!form.name.trim()) {
      next.name = 'Please share your name.';
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      next.email = 'Enter a valid email address.';
    }

    if (!form.phone.trim()) {
      next.phone = 'A phone number helps us reach you faster.';
    }

    if (!form.message.trim()) {
      next.message = 'Tell us a little about your celebration.';
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      setSent(true);
    }
  };


  return (
    <section
      id="contact"
      className="
        relative bg-smoke
        py-20 sm:py-28 md:py-40
        px-5 sm:px-6 md:px-10
        overflow-hidden
      "
    >

      <div
        className="
          max-w-[1400px]
          mx-auto
          grid
          lg:grid-cols-12
          gap-10
          sm:gap-14
          lg:gap-16
        "
      >

        {/* Left Content */}

        <div className="lg:col-span-5">

          <Reveal>
            <span className="eyebrow">
              Get in Touch
            </span>
          </Reveal>


          <Reveal delay={0.1}>
            <h2
              className="
                display-font
                font-light
                text-3xl
                sm:text-4xl
                md:text-6xl
                mt-4
                sm:mt-5
                leading-[1.05]
              "
            >
              Let&rsquo;s Start Your Story
            </h2>
          </Reveal>


          <Reveal delay={0.2}>
            <p
              className="
                mt-6
                sm:mt-8
                text-sm
                sm:text-base
                text-ivory/65
                font-light
                leading-relaxed
                max-w-md
              "
            >
              Share a few details about your celebration and our studio
              director will respond within one business day with availability
              and next steps.
            </p>
          </Reveal>


          <Reveal
            delay={0.3}
            className="
              mt-8
              sm:mt-10
              space-y-2
              text-xs
              sm:text-sm
              text-ivory/60
              font-light
            "
          >
            <p>hello@aranyaweddings.com</p>
            <p>+91 98765 43210</p>
            <p>Studio 4, Fort District, Mumbai, India</p>
          </Reveal>

        </div>



        {/* Form */}

        <div className="lg:col-span-7">

          {sent ? (

            <motion.div
              initial={{
                opacity:0,
                y:16
              }}
              animate={{
                opacity:1,
                y:0
              }}
              className="
                glass-panel
                p-8
                sm:p-12
                text-center
              "
            >

              <CheckCircle2
                className="
                  mx-auto
                  text-champagne
                  mb-5
                "
                size={38}
                strokeWidth={1}
              />


              <h3
                className="
                  display-font
                  text-2xl
                  sm:text-3xl
                  mb-3
                "
              >
                Message Sent
              </h3>


              <p
                className="
                  text-sm
                  sm:text-base
                  text-ivory/60
                  font-light
                "
              >
                Thank you, {form.name.split(' ')[0] || 'friend'}.
                We&rsquo;ll be in touch shortly.
              </p>

            </motion.div>


          ) : (

            <form
              onSubmit={handleSubmit}
              noValidate
              className="
                space-y-6
                sm:space-y-7
              "
            >

              <div
                className="
                  grid
                  sm:grid-cols-2
                  gap-x-5
                  sm:gap-x-6
                  gap-y-6
                  sm:gap-y-7
                "
              >

                <Field
                  label="Full Name"
                  value={form.name}
                  onChange={update('name')}
                  error={errors.name}
                />


                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  error={errors.email}
                />


                <Field
                  label="Phone Number"
                  type="tel"
                  value={form.phone}
                  onChange={update('phone')}
                  error={errors.phone}
                />


                <Field
                  label="Wedding Date"
                  type="date"
                  value={form.weddingDate}
                  onChange={update('weddingDate')}
                />


                <Field
                  label="Wedding Location"
                  value={form.location}
                  onChange={update('location')}
                />


                <div className="field-group">

                  <select
                    value={form.eventType}
                    onChange={update('eventType')}
                    className="
                      field-input
                      filled
                      appearance-none
                    "
                  >

                    {EVENT_TYPES.map((t)=>(
                      <option
                        key={t}
                        value={t}
                        className="bg-smoke"
                      >
                        {t}
                      </option>
                    ))}

                  </select>


                  <label className="field-label filled">
                    Event Type
                  </label>

                </div>

              </div>



              <div className="field-group">

                <textarea
                  rows={4}
                  value={form.message}
                  onChange={update('message')}
                  className={`
                    field-input
                    resize-none
                    min-h-[120px]
                    ${
                      form.message
                      ? 'filled'
                      : ''
                    }
                  `}
                />


                <label className="field-label">
                  Tell us about your celebration *
                </label>


                {errors.message && (
                  <p className="
                    text-xs
                    text-champagne2
                    mt-2
                  ">
                    {errors.message}
                  </p>
                )}

              </div>



              <button
                type="submit"
                data-cursor-hover
                className="
                  btn-magnetic
                  btn-solid
                  w-full
                  sm:w-auto
                  justify-center
                "
              >
                Send Enquiry
                <Send size={14}/>
              </button>


            </form>

          )}

        </div>

      </div>

    </section>
  );
}



function Field({
  label,
  value,
  onChange,
  type='text',
  error
}) {

  return (

    <div className="field-group">

      <input
        type={type}
        value={value}
        onChange={onChange}
        className={`
          field-input
          ${
            value
            ? 'filled'
            : ''
          }
        `}
      />


      <label className="field-label">
        {label}
      </label>


      {error && (
        <p className="
          text-xs
          text-champagne2
          mt-2
        ">
          {error}
        </p>
      )}

    </div>

  );
}