import React, { Suspense, useEffect, useState, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import CanvasLoader from "../Loader";
import { isMobileDevice, isLowTierDevice } from "../../utils/device";

const Computers = ({ isMobile, isTablet, isLowTier }) => {
  const computer = useGLTF("./desktop_pc/scene.gltf");

  // Dynamic responsive scaling and positioning perfectly centered in canvas frame
  const scale = isMobile ? 0.68 : isTablet ? 0.76 : 0.84;
  const position = isMobile
    ? [0, -1.1, -1.0]
    : isTablet
    ? [0, -1.5, -1.2]
    : [0, -1.8, -1.3];

  return (
    <mesh>
      {/* Balanced 360-degree ambient and hemisphere lights */}
      <ambientLight intensity={1.3} />
      <hemisphereLight intensity={0.9} groundColor="#151030" />

      {/* Main key spotlight - enable shadows only on capable desktop devices */}
      <spotLight
        position={[-10, 30, 20]}
        angle={0.3}
        penumbra={1}
        intensity={2.2}
        castShadow={!isMobile && !isLowTier}
        shadow-mapSize={isLowTier ? 512 : 1024}
      />

      {/* Directional lights for full clarity from front, sides, and top */}
      <directionalLight position={[10, 15, 10]} intensity={1.8} />
      {!isLowTier && (
        <>
          <directionalLight position={[-10, 15, -10]} intensity={1.4} />
          <directionalLight position={[0, 15, -15]} intensity={1.2} />
        </>
      )}

      {/* Cyber-neon RGB point lights - optimized light count for low-power GPUs */}
      <pointLight intensity={2.0} position={[0, 3, 3]} />
      <pointLight intensity={3.0} position={[8, 5, -5]} color="#915EFF" />
      {!isLowTier && (
        <>
          <pointLight intensity={2.5} position={[-8, 4, -4]} color="#00cea8" />
          <pointLight intensity={2.0} position={[0, -1, 3]} color="#BF61FF" />
          <pointLight intensity={2.2} position={[0, 4, -6]} color="#7c8fff" />
        </>
      )}

      <primitive
        object={computer.scene}
        scale={scale}
        position={position}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

const ComputersCanvas = () => {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState({
    isMobile: false,
    isTablet: false,
    isLowTier: false,
  });

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setDeviceInfo({
        isMobile: width <= 640 || isMobileDevice(),
        isTablet: width > 640 && width <= 1024,
        isLowTier: isLowTierDevice(),
      });
    };

    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });

    // IntersectionObserver to pause the 3D render loop when offscreen
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { rootMargin: "150px" }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
    };
  }, []);

  const dpr = deviceInfo.isLowTier || deviceInfo.isMobile ? 1 : 1.25;

  return (
    <div ref={containerRef} className="w-full h-full">
      <Canvas
        shadows={!deviceInfo.isMobile && !deviceInfo.isLowTier}
        frameloop={isVisible ? "always" : "never"}
        dpr={[1, dpr]}
        camera={{
          position: [20, 3, 5],
          fov: deviceInfo.isMobile ? 28 : 25,
        }}
        gl={{
          antialias: !deviceInfo.isMobile,
          alpha: true,
          powerPreference: "high-performance",
        }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
            autoRotate={isVisible}
            autoRotateSpeed={deviceInfo.isMobile ? 1.8 : 2.5}
            enablePan={false}
          />
          <Computers
            isMobile={deviceInfo.isMobile}
            isTablet={deviceInfo.isTablet}
            isLowTier={deviceInfo.isLowTier}
          />
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
};

export default ComputersCanvas;
