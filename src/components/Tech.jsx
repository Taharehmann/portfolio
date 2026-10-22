import React, { useEffect, useRef } from "react";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { styles } from "../styles";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isLowTierDevice } from "../utils/device";

gsap.registerPlugin(ScrollTrigger);

const Tech = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const isLowTier = isLowTierDevice();

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Tech icon animations - optimized for low-tier devices
      gsap.fromTo(
        ".tech-icon-card",
        {
          opacity: 0,
          y: isLowTier ? 30 : 50,
          rotateX: isLowTier ? 0 : 25,
          scale: 0.85,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration: isLowTier ? 0.5 : 0.7,
          stagger: isLowTier ? 0.025 : 0.04,
          ease: isLowTier ? "power2.out" : "back.out(1.2)",
          scrollTrigger: {
            trigger: ".tech-icons-wrapper",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef}>
      <div ref={headerRef} className="text-center mb-10 sm:mb-14">
        <p className={styles.sectionSubText}>Technologies I work with</p>
        <h2 className={styles.sectionHeadText}>Tech Stack.</h2>
      </div>
      <div className="tech-icons-wrapper flex flex-row flex-wrap justify-center items-center gap-2 xs:gap-3 sm:gap-5 md:gap-7 max-w-full px-1">
        {technologies.map((technology) => (
          <div className="tech-icon-card" key={technology.name}>
            <div className="tech-icon-inner p-1.5 xs:p-2 sm:p-3">
              <img
                src={technology.icon}
                alt={technology.name}
                loading="lazy"
                decoding="async"
                className="w-7 h-7 xs:w-9 xs:h-9 sm:w-14 sm:h-14 object-contain"
              />
              <p className="text-secondary text-[9px] xs:text-[10px] sm:text-[12px] mt-1 sm:mt-1.5 text-center font-medium truncate max-w-[62px] xs:max-w-[76px] sm:max-w-[95px]">
                {technology.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SectionWrapper(Tech, "");
