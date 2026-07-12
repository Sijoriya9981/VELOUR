import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);


  useEffect(() => {

    const onScroll = () =>
      setScrolled(window.scrollY > 60);


    window.addEventListener(
      'scroll',
      onScroll,
      {
        passive: true
      }
    );


    return () =>
      window.removeEventListener(
        'scroll',
        onScroll
      );

  }, []);




  const handleLink = (href) => {

    setOpen(false);

    document
      .querySelector(href)
      ?.scrollIntoView({
        behavior:'smooth'
      });

  };




  return (

    <>

      <header

        className={`
          fixed
          top-0
          left-0
          right-0
          z-40
          transition-all
          duration-700

          ${
            scrolled
              ? 'glass-panel py-3 sm:py-4'
              : 'bg-transparent py-5 sm:py-7'
          }

        `}

      >

        <nav

          className="
            max-w-[1400px]
            mx-auto
            px-5
            sm:px-6
            md:px-10
            flex
            items-center
            justify-between
          "

        >


          {/* Logo */}

          <a

            href="#home"

            data-cursor-hover

            onClick={(e)=>{

              e.preventDefault();

              handleLink('#home');

            }}

            className="
              display-font
              text-2xl
              sm:text-3xl
              tracking-wide
            "

          >

            Aranya

          </a>





          {/* Desktop Menu */}

          <ul
            className="
              hidden
              lg:flex
              items-center
              gap-9
            "
          >

            {NAV_LINKS.map((link)=>(

              <li key={link.href}>

                <a

                  href={link.href}

                  data-cursor-hover

                  onClick={(e)=>{

                    e.preventDefault();

                    handleLink(link.href);

                  }}

                  className="
                    text-[0.72rem]
                    tracking-[0.2em]
                    uppercase
                    text-ivory/80
                    hover:text-champagne
                    transition-colors
                    duration-300
                  "

                >

                  {link.label}

                </a>

              </li>

            ))}

          </ul>





          {/* Desktop Button */}

          <button

            onClick={(e)=>{

              e.preventDefault();

              handleLink('#booking');

            }}

            data-cursor-hover

            className="
              hidden
              lg:inline-flex
              btn-magnetic
              btn-solid
              text-[0.68rem]
              py-3
              px-6
            "

          >

            Book Appointment

          </button>





          {/* Mobile Button */}

          <button

            aria-label="Toggle menu"

            className="
              lg:hidden
              text-ivory
              p-2
              -mr-2
            "

            onClick={() =>
              setOpen((v)=>!v)
            }

          >

            {open
              ? <X size={26}/>
              : <Menu size={26}/>
            }


          </button>



        </nav>


      </header>





      {/* Mobile Menu */}

      <AnimatePresence>

        {open && (

          <motion.div

            initial={{
              clipPath:
                'inset(0 0 100% 0)'
            }}

            animate={{
              clipPath:
                'inset(0 0 0% 0)'
            }}

            exit={{
              clipPath:
                'inset(0 0 100% 0)'
            }}

            transition={{
              duration:0.6,
              ease:[
                0.65,
                0,
                0.35,
                1
              ]
            }}

            className="
              fixed
              inset-0
              z-30
              bg-ink
              flex
              flex-col
              items-center
              justify-center
              gap-6
              sm:gap-8
              lg:hidden
              px-5
            "

          >


            {NAV_LINKS.map((link,i)=>(

              <motion.a

                key={link.href}

                href={link.href}

                initial={{
                  opacity:0,
                  y:20
                }}

                animate={{
                  opacity:1,
                  y:0
                }}

                transition={{
                  delay:
                    0.15+i*0.06
                }}

                onClick={(e)=>{

                  e.preventDefault();

                  handleLink(link.href);

                }}

                className="
                  display-font
                  text-3xl
                  sm:text-4xl
                  text-ivory
                "

              >

                {link.label}

              </motion.a>


            ))}



            <button

              onClick={(e)=>{

                e.preventDefault();

                handleLink('#booking');

              }}

              className="
                btn-magnetic
                btn-solid
                mt-3
                sm:mt-4
                w-full
                max-w-xs
              "

            >

              Book Appointment

            </button>


          </motion.div>

        )}

      </AnimatePresence>


    </>

  );
}