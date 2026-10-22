import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  Works,
  Workspace,
  Scroll3DScene,
} from "./components";
import Footer from "./components/Footer";
import { isMobileDevice, isLowTierDevice, isTouchDevice } from "./utils/device";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  useEffect(() => {
    const isMobile = isMobileDevice();
    const isTouch = isTouchDevice();
    const isLowTier = isLowTierDevice();

    let lenis = null;
    let updateRaf = null;

    // Use Lenis smooth momentum scrolling ONLY on desktop pointer devices
    // Touch/mobile devices use hardware-accelerated native compositor momentum scrolling
    if (!isTouch && !isMobile && !isLowTier) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 0.9,
      });

      lenis.on("scroll", ScrollTrigger.update);

      updateRaf = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(updateRaf);
    }

    // Set healthy lag smoothing to prevent visual stutter during brief GC spikes
    gsap.ticker.lagSmoothing(500, 33);

    // 3D perspective scroll tilt on sections - enable ONLY on high-performance desktop screens
    // On mobile / low-RAM laptops, avoid 3D section tilting to prevent GPU texture memory exhaustion
    if (!isMobile && !isLowTier && window.innerWidth > 1024) {
      const sections = document.querySelectorAll(".scroll-section");
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          {
            opacity: 0.6,
            scale: 0.98,
            rotateX: 1.5,
          },
          {
            opacity: 1,
            scale: 1,
            rotateX: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 90%",
              end: "top 40%",
              scrub: 0.5,
            },
          }
        );
      });
    }

    return () => {
      if (updateRaf) {
        gsap.ticker.remove(updateRaf);
      }
      if (lenis) {
        lenis.destroy();
      }
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary min-h-screen text-white overflow-x-hidden">
        {/* Persistent 3D Background Starfield */}
        <Scroll3DScene />

        {/* Content Layers */}
        <div className="relative z-10">
          <div className="hero-section-bg">
            <Navbar />
            <Hero />
          </div>
          <div className="scroll-section">
            <About />
          </div>
          <div className="scroll-section">
            <Workspace />
          </div>
          <div className="scroll-section">
            <Experience />
          </div>
          <div className="scroll-section">
            <Tech />
          </div>
          <div className="scroll-section">
            <Works />
          </div>
          <div className="scroll-section">
            <Feedbacks />
          </div>
          <div className="relative z-0 scroll-section">
            <Contact />
            <Footer />
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
