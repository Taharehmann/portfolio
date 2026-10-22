import React, { Suspense, useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { isMobileDevice, isLowTierDevice } from "../../utils/device";

// High-density cosmic starfield with speed warp on scroll
const generateCosmicStars = (count, radius) => {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = Math.cbrt(Math.random()) * radius;
    const sinPhi = Math.sin(phi);
    arr[i * 3] = r * sinPhi * Math.cos(theta);
    arr[i * 3 + 1] = r * sinPhi * Math.sin(theta);
    arr[i * 3 + 2] = r * Math.cos(phi);
  }
  return arr;
};

const CosmicStars = ({ scrollProgress, mouse, count }) => {
  const pointsRef = useRef();
  const sphere = useMemo(() => generateCosmicStars(count, 30), [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      const scrollSpeed = scrollProgress.current * 0.8;
      pointsRef.current.rotation.y = scrollSpeed + state.clock.elapsedTime * 0.015;
      pointsRef.current.rotation.x = scrollProgress.current * 0.3 + mouse.current.y * 0.05;
      pointsRef.current.rotation.z = mouse.current.x * 0.05;
    }
  });

  return (
    <group>
      <Points key={`stars-${count}`} ref={pointsRef} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#915EFF"
          size={0.07}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.75}
        />
      </Points>
    </group>
  );
};

// Main Scene Controller & Camera with Mouse Parallax for Starfield
const SceneContent = ({ scrollProgress, mouse, isMobile, count }) => {
  useFrame((state) => {
    // Dynamic FOV for portrait/mobile vs desktop
    const targetFov = isMobile ? 38 : 25;
    if (Math.abs(state.camera.fov - targetFov) > 0.1) {
      state.camera.fov = THREE.MathUtils.lerp(state.camera.fov, targetFov, 0.1);
      state.camera.updateProjectionMatrix();
    }

    // Mouse / touch parallax
    const parallaxX = mouse.current.x * (isMobile ? 0.15 : 0.35);
    const parallaxY = mouse.current.y * (isMobile ? 0.1 : 0.2);

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, parallaxX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, parallaxY, 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 6, 0.05);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <CosmicStars scrollProgress={scrollProgress} mouse={mouse} count={count} />
    </>
  );
};

const Scroll3DScene = () => {
  const scrollProgress = useRef(0);
  const mouse = useRef({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [isLowTier, setIsLowTier] = useState(false);
  const [currentSection, setCurrentSection] = useState("Hero");
  const [pct, setPct] = useState(0);

  // Cached landmark offsets to prevent layout thrashing on scroll/frame
  const landmarksRef = useRef({
    aboutTop: 0,
    workspaceTop: 0,
    workTop: 0,
    contactTop: 0,
    totalDocHeight: 1,
  });

  const updateLandmarks = () => {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const vh = window.innerHeight || 800;
    const docHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    ) - vh;

    const aboutEl = document.getElementById("about");
    const workspaceEl = document.getElementById("workspace");
    const workEl = document.getElementById("work");
    const contactEl = document.getElementById("contact");

    const getDocTop = (el) => (el ? el.getBoundingClientRect().top + scrollY : 0);

    const aboutTop = aboutEl ? Math.max(getDocTop(aboutEl) - vh * 0.4, 100) : 400;
    const workspaceTop = workspaceEl ? Math.max(getDocTop(workspaceEl) - vh * 0.25, aboutTop + 150) : 1000;
    const workTop = workEl ? Math.max(getDocTop(workEl) - vh * 0.25, workspaceTop + 200) : workspaceTop + 1200;
    const contactTop = contactEl ? Math.max(getDocTop(contactEl) - vh * 0.5, workTop + 200) : workTop + 1000;

    landmarksRef.current = {
      aboutTop,
      workspaceTop,
      workTop,
      contactTop,
      totalDocHeight: Math.max(docHeight, 1),
    };
  };

  const calculateDynamicProgress = () => {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const { aboutTop, workspaceTop, workTop, contactTop, totalDocHeight } = landmarksRef.current;

    let p = 0;
    if (scrollY < aboutTop) {
      const ratio = Math.min(Math.max(scrollY / aboutTop, 0), 1);
      p = ratio * 0.16;
    } else if (scrollY < workspaceTop) {
      const ratio = (scrollY - aboutTop) / Math.max(workspaceTop - aboutTop, 1);
      p = 0.16 + ratio * 0.3;
    } else if (scrollY < workTop) {
      const ratio = (scrollY - workspaceTop) / Math.max(workTop - workspaceTop, 1);
      p = 0.46 + ratio * 0.16;
    } else if (scrollY < contactTop) {
      const ratio = (scrollY - workTop) / Math.max(contactTop - workTop, 1);
      p = 0.62 + ratio * 0.16;
    } else {
      const remaining = Math.max(totalDocHeight - contactTop, 1);
      const ratio = Math.min(Math.max((scrollY - contactTop) / remaining, 0), 1);
      p = 0.78 + ratio * 0.22;
    }

    return Math.min(Math.max(p, 0), 1);
  };

  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(isMobileDevice());
      setIsLowTier(isLowTierDevice());
      updateLandmarks();
    };

    checkDevice();
    window.addEventListener("resize", checkDevice, { passive: true });

    // Track mouse & touch events for parallax with passive listeners
    const handlePointerMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      if (clientX !== undefined && clientY !== undefined) {
        mouse.current.x = (clientX / window.innerWidth) * 2 - 1;
        mouse.current.y = -(clientY / window.innerHeight) * 2 + 1;
      }
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handlePointerMove, { passive: true });

    // Passive scroll handler using cached landmarks - ZERO forced layout reflow!
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const progress = calculateDynamicProgress();
          scrollProgress.current = progress;
          setPct(Math.round(progress * 100));

          if (progress < 0.16) setCurrentSection("Hero");
          else if (progress < 0.46) setCurrentSection("Introduction");
          else if (progress < 0.62) setCurrentSection("Workspace");
          else if (progress < 0.75) setCurrentSection("Experience");
          else if (progress < 0.85) setCurrentSection("Projects");
          else setCurrentSection("Contact");

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("resize", checkDevice);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Optimized star count for device tier: 400 for mobile/low-tier, 1000 for desktop
  const starCount = isLowTier || isMobile ? 400 : 1000;
  const dpr = isLowTier || isMobile ? 1 : 1.25;

  return (
    <>
      {/* Fixed Fullscreen 3D Viewport for Cosmic Starfield */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none overflow-hidden">
        <Canvas
          dpr={[1, dpr]}
          camera={{ position: [0, 0, 6], fov: 25 }}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <Suspense fallback={null}>
            <SceneContent
              scrollProgress={scrollProgress}
              mouse={mouse}
              isMobile={isMobile}
              count={starCount}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Moto-Card Style 3D Scroll HUD Indicator (Desktop only) */}
      <div className="moto-scroll-hud hidden lg:flex">
        <div className="moto-hud-track">
          <div
            className="moto-hud-progress"
            style={{ height: `${pct}%` }}
          />
        </div>
        <div className="moto-hud-info">
          <span className="moto-hud-section">{currentSection}</span>
          <span className="moto-hud-pct">{pct}%</span>
        </div>
      </div>
    </>
  );
};

export default Scroll3DScene;
