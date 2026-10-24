import { motion } from "framer-motion";
import Footer from "../layout/Footer";
import { useEffect, useState } from "react";

export default function Contact() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // disable animations on mobile
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const titleVariants = {
    hidden: { y: "100%" },
    visible: {
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="contact"
      className="md:min-h-screen flex flex-col justify-between pt-12 pb-8 sm:pt-16 sm:pb-12 md:py-24 px-4 sm:px-6 md:px-16 relative overflow-hidden bg-[#050a15] text-white"
    >
      <div className="max-w-7xl w-full mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between md:gap-8 lg:gap-12">
          {/* Title Group */}
          <div>
            <div className="overflow-hidden">
              <motion.h2
                initial={isMobile ? "visible" : "hidden"}
                whileInView="visible"
                viewport={{ once: true }}
                variants={titleVariants}
                className="text-[15vw] md:text-[12vw] leading-[0.8] font-bold uppercase tracking-tighter"
              >
                Let's
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                initial={isMobile ? "visible" : "hidden"}
                whileInView="visible"
                viewport={{ once: true }}
                variants={titleVariants}
                className="text-[15vw] md:text-[12vw] font-bold uppercase tracking-tighter italic text-transparent bg-clip-text bg-gradient-to-r from-white to-white/20 pb-2 pr-2.5 md:pr-4"
              >
                Connect
              </motion.h2>
            </div>
          </div>

          {/* Socials beside text */}
          <div className="flex flex-col mt-6 sm:mt-10 md:mt-0 md:mb-20 lg:mb-28 xl:mb-32">
            <p className="text-gray-400 font-mono uppercase text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl tracking-[0.25em] mb-4 sm:mb-6 md:mb-8 font-semibold">
              Socials
            </p>

            <div className="grid grid-cols-4 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:gap-8 w-full max-w-sm sm:max-w-md md:max-w-none md:w-fit">
              {[
                {
                  href: "https://www.linkedin.com/in/apurv7gupta/",
                  label: "LinkedIn",
                  path: "M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0h4.8v2.2h.1c.7-1.3 2.4-2.7 5-2.7 5.3 0 6.6 3.5 6.6 8V24h-5V16.6c0-1.8 0-4.1-2.5-4.1s-2.9 2-2.9 4V24h-5V8z",
                },
                {
                  href: "https://github.com/0xd34db8",
                  label: "GitHub",
                  path: "M12 .5C5.73.5.5 5.74.5 12.02c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.55-3.87-1.55-.53-1.34-1.3-1.7-1.3-1.7-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.55-.3-5.23-1.28-5.23-5.68 0-1.25.45-2.27 1.2-3.07-.12-.3-.52-1.52.12-3.17 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.18-1.18 3.18-1.18.64 1.65.24 2.87.12 3.17.75.8 1.2 1.82 1.2 3.07 0 4.42-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.15c0 .31.21.66.8.55 4.56-1.53 7.84-5.85 7.84-10.95C23.5 5.74 18.27.5 12 .5z",
                },
                {
                  href: "https://medium.com/@apurv_gupta",
                  label: "Medium",
                  path: "M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z",
                },
                {
                  href: "mailto:apurvgupta.2017@gmail.com",
                  label: "Email",
                  path: "M2 4h20v16H2V4zm10 7L4 6v12h16V6l-8 5z",
                },
              ].map(({ href, label, path }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="
                    flex items-center justify-center
                    w-full aspect-square
                    max-w-[72px] sm:max-w-[80px]
                    md:max-w-none
                    md:w-28 md:h-28
                    lg:w-36 lg:h-36
                    xl:w-44 xl:h-44
                    rounded-xl md:rounded-2xl lg:rounded-3xl
                    border border-[hsl(220,100%,60%)]/20
                    bg-[hsl(220,100%,60%)]/5
                    text-gray-400
                    backdrop-blur-sm
                    transition-all duration-300
                    hover:border-[hsl(220,100%,60%)]/40
                    hover:text-[hsl(220,100%,60%)]
                    hover:shadow-[0_0_40px_-6px_hsl(220,100%,60%)]
                    hover:scale-105 active:scale-95
                  "
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6 sm:w-7 sm:h-7 md:w-12 md:h-12 lg:w-16 lg:h-16 xl:w-20 xl:h-20"
                  >
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 sm:mt-6 md:mt-0 grid grid-cols-2 gap-4 items-center">
          <div className="space-y-12"></div>

          <div className="flex items-center justify-end">
            <a
              href="#home"
              aria-label="Back to top"
              onClick={(e) => {
                e.preventDefault();
                // @ts-expect-error: window.locomotiveScroll is not typed
                if (window.locomotiveScroll) window.locomotiveScroll.scrollTo("#home");
                else document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
                window.history.pushState(null, "", "#home");
              }}
            >
              <div className="w-24 h-24 md:w-40 md:h-40 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-500 group relative">
                <span className="text-[10px] md:text-base font-bold text-center leading-tight">
                  Back <br /> To <br /> Top ↑
                </span>
                <div className="absolute inset-0 rounded-full border border-blue-400 animate-ping opacity-20 hidden md:block" />
              </div>
            </a>
          </div>
        </div>
      </div>

      <Footer />

      <div className="absolute -bottom-20 -right-20 w-[60vw] h-[40vw] bg-blue-700 rounded-full blur-[100px] opacity-20 pointer-events-none hidden sm:block" />
    </section>
  );
}
