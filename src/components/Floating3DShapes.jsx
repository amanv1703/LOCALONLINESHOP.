import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

const FloatingShape = ({ position, rotation, scale, geometry, speed = 1, floatIntensity = 2 }) => {
  const meshRef = useRef();
  const initialY = position[1];

  useFrame(() => {
    // Sync position with scroll
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    // As we scroll down, the object moves up (so we subtract scroll)
    // We adjust the speed factor to taste
    const scrollOffset = scrollY * 0.005 * speed;
    
    if (meshRef.current) {
      // Base rotation + some continuous rotation
      meshRef.current.rotation.x += 0.002;
      meshRef.current.rotation.y += 0.003;
      
      // Update Y position based on scroll
      // We use lerp for smoothness
      const targetY = initialY + scrollOffset;
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={floatIntensity}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={scale} geometry={geometry}>
        <MeshTransmissionMaterial 
          backside
          samples={4}
          thickness={0.5}
          chromaticAberration={0.05}
          anisotropy={0.1}
          distortion={0.1}
          distortionScale={0.5}
          temporalDistortion={0.1}
          color="#ffffff"
          metalness={0.1}
          roughness={0.1}
        />
      </mesh>
    </Float>
  );
};

const Scene = () => {
  const { viewport } = useThree();
  
  // Create shared geometries to save memory
  const torusGeo = new THREE.TorusGeometry(1, 0.3, 32, 64);
  const icosahedronGeo = new THREE.IcosahedronGeometry(1, 0);
  const sphereGeo = new THREE.SphereGeometry(1, 32, 32);

  // Responsive spread based on viewport
  const w = viewport.width;
  const h = viewport.height;

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Environment preset="city" />

      {/* Hero shapes (visible initially, move up fast on scroll) */}
      <FloatingShape geometry={torusGeo} position={[-w * 0.3, h * 0.2, -2]} scale={1.5} rotation={[1, 0.5, 0]} speed={1.5} />
      <FloatingShape geometry={icosahedronGeo} position={[w * 0.4, -h * 0.1, -5]} scale={2} rotation={[0, 1, 0.5]} speed={0.8} />
      
      {/* Middle section shapes (start lower, scroll up) */}
      <FloatingShape geometry={sphereGeo} position={[-w * 0.4, -h * 1.5, -4]} scale={1.2} rotation={[0, 0, 0]} speed={1.2} floatIntensity={4} />
      <FloatingShape geometry={torusGeo} position={[w * 0.25, -h * 2.2, -1]} scale={0.8} rotation={[0.5, 1, -0.5]} speed={2} />
      
      {/* Lower section shapes */}
      <FloatingShape geometry={icosahedronGeo} position={[-w * 0.15, -h * 3.5, -3]} scale={1.5} rotation={[0.2, 0.4, 0.8]} speed={1} />
      <FloatingShape geometry={torusGeo} position={[w * 0.4, -h * 4.5, -6]} scale={2.5} rotation={[1.2, 0.1, 0.5]} speed={0.5} />
    </>
  );
};

const Floating3DShapes = () => {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-[-5]">
      <Canvas 
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};

export default Floating3DShapes;
