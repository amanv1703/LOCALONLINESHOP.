import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useVideoTexture } from '@react-three/drei';
import * as THREE from 'three';

const VideoMaterial = ({ url }) => {
  const texture = useVideoTexture(url, {
    crossOrigin: 'Anonymous',
    muted: true,
    loop: true,
    start: true,
    playsInline: true,
  });

  return (
    <meshBasicMaterial 
      map={texture} 
      toneMapped={false}
      side={THREE.DoubleSide}
    />
  );
};

// Global mouse tracker for parallax
const mouse = { x: 0, y: 0 };
let isHovering = false;

const InteractivePlane = ({ url }) => {
  const meshRef = useRef();
  const { viewport } = useThree();

  useEffect(() => {
    let ticking = false;
    const handleMouseMove = (e) => {
      isHovering = true;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // Normalize mouse coordinates to -1 to +1
          mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
          mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
          ticking = false;
        });
        ticking = true;
      }
    };
    
    // reset rotation when mouse leaves window
    const handleMouseLeave = () => {
        isHovering = false;
    }
    
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useFrame(() => {
    if (meshRef.current) {
        // Return to center if mouse left window, otherwise follow mouse
        const targetX = isHovering ? -mouse.y * 0.05 : 0;
        const targetY = isHovering ? mouse.x * 0.05 : 0;
        
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetX, 0.05);
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetY, 0.05);
    }
  });

  // Calculate the scale to cover the viewport while maintaining aspect ratio (assuming 16:9 video)
  const videoAspect = 16 / 9;
  const viewportAspect = viewport.width / viewport.height;
 
  let scale = [viewport.width, viewport.height, 1];
  
  if (viewportAspect > videoAspect) {
    // Viewport is wider than video
    scale = [viewport.width, viewport.width / videoAspect, 1];
  } else {
    // Viewport is taller than video
    scale = [viewport.height * videoAspect, viewport.height, 1];
  }

  // Slightly enlarge the plane to avoid seeing edges when rotating
  const scaleMultiplier = 1.1;

  return (
    <mesh ref={meshRef} scale={[scale[0] * scaleMultiplier, scale[1] * scaleMultiplier, 1]}>
      <planeGeometry args={[1, 1, 8, 8]} />
      <React.Suspense fallback={<meshBasicMaterial color="#000000" />}>
        <VideoMaterial url={url} />
      </React.Suspense>
    </mesh>
  );
};

const Video3DModel = ({ videoUrl = '', className = '' }) => {
  return (
    <div className={`w-full h-full absolute inset-0 -z-10 ${className}`} style={{ pointerEvents: 'none' }}>
      <Canvas 
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
      >
        <InteractivePlane url={videoUrl} />
      </Canvas>
    </div>
  );
};

export default React.memo(Video3DModel);
