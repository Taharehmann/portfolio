import React, { useEffect, useRef } from "react";
import { Tilt } from "react-tilt";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { github } from "../assets";
import { isMobileDevice, isLowTierDevice } from "../utils/device";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ProjectCard = ({
  index,
  name,
  tagline,
  headline,
  description,
  tags,
  image,
  source_code_link,
}) => {
  const cardRef = useRef(null);
  const isMobile = isMobileDevice();
  const isLowTier = isLowTierDevice();

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const anim = gsap.fromTo(
      el,
      {
        opacity: 0,
        y: isLowTier ? 30 : 60,
        scale: 0.95,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: isLowTier ? 0.6 : 0.8,
        delay: index * 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      if (anim.scrollTrigger) anim.scrollTrigger.kill();
    };
  }, [index, isLowTier]);

  const tiltOptions = {
    max: isMobile ? 0 : 15,
    scale: isMobile ? 1 : 1.02,
    speed: 400,
    reset: true,
  };

  return (
    <div ref={cardRef} className="w-full max-w-[360px]">
      <Tilt options={tiltOptions} className="w-full h-full">
        <div className="w-full h-full green-pink-gradient p-[1px] rounded-[24px] shadow-card group">
          <div className="bg-[#151030]/90 backdrop-blur-md border border-white/10 p-5 rounded-[24px] flex flex-col justify-between h-full min-h-[460px]">
            {/* Image Thumbnail Container - Full width uncropped display */}
            <div className="relative w-full rounded-2xl overflow-hidden bg-[#0a071e] border border-white/10 flex items-center justify-center">
              <img
                src={image}
                alt={name}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />

              {/* Source Code Link overlay button */}
              <div className="absolute top-2.5 right-2.5 flex gap-2 z-10">
                {source_code_link && (
                  <button
                    onClick={() => window.open(source_code_link, "_blank")}
                    aria-label={`View ${name} source code`}
                    className="black-gradient w-8 h-8 sm:w-9 sm:h-9 rounded-full flex justify-center items-center cursor-pointer border border-white/15 hover:border-[#915EFF] transition-colors shadow-lg"
                  >
                    <img
                      src={github}
                      alt="github"
                      className="w-1/2 h-1/2 object-contain"
                    />
                  </button>
                )}
              </div>
            </div>

            {/* Details - All text and description moved down above the line */}
            <div className="mt-auto pt-4 flex flex-col justify-end">
              <div>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="text-white font-bold text-[22px] tracking-tight group-hover:text-[#915EFF] transition-colors">
                    {name}
                  </h3>
                  {tagline && (
                    <span className="text-[11px] font-semibold text-[#00CEA8] uppercase tracking-wider bg-[#00CEA8]/10 px-2.5 py-0.5 rounded-full border border-[#00CEA8]/30">
                      {tagline}
                    </span>
                  )}
                </div>

                {headline && (
                  <h4 className="mt-2 text-white font-semibold text-[14px] sm:text-[15px] leading-snug">
                    {headline}
                  </h4>
                )}

                <p className="mt-2 text-secondary text-[12px] sm:text-[13px] leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Tech Tags */}
              <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={`${name}-${tag.name}`}
                    className={`text-[12px] font-medium ${tag.color}`}
                  >
                    #{tag.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Tilt>
    </div>
  );
};

const EmptyProjectSlot = ({ index }) => {
  const slotRef = useRef(null);
  const isLowTier = isLowTierDevice();

  useEffect(() => {
    const anim = gsap.fromTo(
      slotRef.current,
      { opacity: 0, y: isLowTier ? 30 : 60, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: isLowTier ? 0.6 : 0.8,
        delay: index * 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: slotRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      if (anim.scrollTrigger) anim.scrollTrigger.kill();
    };
  }, [index, isLowTier]);

  return (
    <div ref={slotRef} className="project-slot">
      <div className="project-slot-inner min-h-[460px]">
        <div className="project-slot-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
        </div>
        <h3 className="text-white text-[20px] font-bold mt-4">Coming Soon</h3>
        <p className="text-secondary text-[14px] mt-2 text-center">
          New project being prepared
        </p>
        <div className="project-slot-pulse" />
      </div>
    </div>
  );
};

const Works = () => {
  const headerRef = useRef(null);
  const descRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        descRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: descRef.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const totalDisplaySlots = 3;
  const emptySlotsCount = Math.max(0, totalDisplaySlots - projects.length);

  return (
    <>
      <div ref={headerRef}>
        <p className={`${styles.sectionSubText}`}>My work</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
      </div>

      <div className="w-full flex" ref={descRef}>
        <p className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]">
          Following projects showcase my skills and experience through real-world
          examples of my work. Each project is briefly described with links to code
          repositories and live demos. It reflects my ability to solve complex
          problems, work with different technologies, and manage projects
          effectively.
        </p>
      </div>

      <div className="works-container mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-7">
        {/* Render active projects */}
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}

        {/* Render empty coming soon slots to maintain 3-column aesthetic */}
        {Array.from({ length: emptySlotsCount }).map((_, i) => (
          <EmptyProjectSlot
            key={`empty-slot-${i}`}
            index={projects.length + i}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
