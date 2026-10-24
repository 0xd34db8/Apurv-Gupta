import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Footer: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();

    const checkVisibility = () => {
      const footer = document.getElementById("footer");
      if (!footer) return;

      const rect = footer.getBoundingClientRect();

      if (rect.top <= window.innerHeight || window.innerWidth < 768) {
        setIsVisible(true);

        if (rect.top <= window.innerHeight) {
          window.removeEventListener("scroll", checkVisibility);
        }
      }
    };

    window.addEventListener("scroll", checkVisibility);
    window.addEventListener("resize", checkMobile);
    checkVisibility();

    return () => {
      window.removeEventListener("scroll", checkVisibility);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  return (
    <footer id="footer">
      <motion.div
        // If mobile: no initial hidden state, no animation
        initial={isMobile ? { opacity: 1 } : { opacity: 0 }}
        animate={isMobile ? { opacity: 1 } : isVisible ? { opacity: 1 } : {}}
        transition={{
          duration: isMobile ? 0 : 0.9,
          ease: [0.43, 0.13, 0.23, 0.96],
        }}
        className="absolute bottom-4 sm:bottom-6 md:bottom-0 left-0"
      >
        <img
          src="/Footer_LOGO.png"
          alt="Logo"
          className="md:ml-30 h-28 sm:h-36 md:h-80 pointer-events-none z-0"
        />
      </motion.div>
    </footer>
  );
};

export default Footer;
