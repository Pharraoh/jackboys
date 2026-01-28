import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, OrbitControls, PerspectiveCamera, Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

// --- THE CAR COMPONENT (BRIGHTER & SIMPLIFIED) ---
const WireframeCar = (props) => {
  const group = useRef();
  
  // Continuous rotation so you KNOW it's working
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if(group.current) {
        group.current.rotation.y = t * 0.5; // Constant spin
        group.current.position.y = -0.5 + Math.sin(t * 2) * 0.05; // Bounce
    }
  });

  // GLOWING MATERIAL - Ensures visibility against dark backgrounds
  const neonMaterial = new THREE.MeshStandardMaterial({ 
    color: '#4A5D23',
    emissive: '#4A5D23', // This makes it glow self-sufficiently
    emissiveIntensity: 0.5,
    wireframe: true,
  });
  
  const accentMaterial = new THREE.MeshStandardMaterial({ 
    color: '#FF4500', 
    emissive: '#FF4500',
    emissiveIntensity: 0.8,
    wireframe: true 
  });

  return (
    <group ref={group} {...props}>
      {/* Main Chassis */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[2, 0.6, 4.2]} />
        <primitive object={neonMaterial} />
      </mesh>

      {/* Cabin */}
      <mesh position={[0, 1.2, -0.3]}>
        <boxGeometry args={[1.7, 0.9, 2.2]} />
        <primitive object={neonMaterial} />
      </mesh>

      {/* Hood Accent */}
      <mesh position={[0, 0.81, 1.2]} rotation={[-0.1, 0, 0]}>
        <planeGeometry args={[0.5, 1.5]} />
        <meshBasicMaterial color="#FF4500" side={THREE.DoubleSide} />
      </mesh>

      {/* Bright Headlights */}
      <mesh position={[-0.6, 0.5, 2.15]}>
        <circleGeometry args={[0.25, 16]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      <mesh position={[0.6, 0.5, 2.15]}>
        <circleGeometry args={[0.25, 16]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>

      {/* Wheels */}
      {/* (Simplified to basic cylinders to ensure they render) */}
      <mesh position={[-1.1, 0.3, 1.2]} rotation={[0, 0, Math.PI/2]}>
        <cylinderGeometry args={[0.4, 0.4, 0.5, 16]} />
        <meshBasicMaterial color="#222" wireframe />
      </mesh>
      <mesh position={[1.1, 0.3, 1.2]} rotation={[0, 0, Math.PI/2]}>
        <cylinderGeometry args={[0.4, 0.4, 0.5, 16]} />
        <meshBasicMaterial color="#222" wireframe />
      </mesh>
      <mesh position={[-1.1, 0.3, -1.2]} rotation={[0, 0, Math.PI/2]}>
        <cylinderGeometry args={[0.4, 0.4, 0.5, 16]} />
        <meshBasicMaterial color="#222" wireframe />
      </mesh>
      <mesh position={[1.1, 0.3, -1.2]} rotation={[0, 0, Math.PI/2]}>
        <cylinderGeometry args={[0.4, 0.4, 0.5, 16]} />
        <meshBasicMaterial color="#222" wireframe />
      </mesh>
    </group>
  );
};

// --- THE SCENE ---
const Scene = () => {
  return (
    <>
      <PerspectiveCamera makeDefault position={[3, 2, 6]} fov={50} />
      <OrbitControls enableZoom={true} />

      {/* Lights - Cranked up intensity */}
      <ambientLight intensity={2} />
      <pointLight position={[10, 10, 10]} intensity={5} color="#FF4500" />
      
      {/* Stars to give depth reference */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      {/* Background Text */}
      <group position={[0, 1, -3]}>
        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5}>
          <Text
            font="https://fonts.gstatic.com/s/anton/v23/1Ptgg87LROyAm3K8-C8.woff"
            fontSize={4}
            lineHeight={0.8}
            letterSpacing={-0.05}
            color="#2a3812"
            anchorX="center"
            anchorY="middle"
          >
            UTOPIA
          </Text>
        </Float>
      </group>

      {/* THE CAR */}
      <WireframeCar position={[0, -0.5, 0]} />

      {/* Floor Grid - Helps visualize space */}
      <gridHelper args={[20, 20, 0xff0000, 0x222222]} position={[0, -0.5, 0]} />
    </>
  );
};

// --- MAIN PAGE ---
const UtopiaCarPage = () => {
  return (
    // Ensuring the parent has explicit height
    <div className="relative w-full h-screen bg-black overflow-hidden">
      
      {/* 3D Layer */}
      <div className="absolute inset-0 z-0">
        <Canvas>
           {/* Color background ensures we see the canvas size */}
           <color attach="background" args={['#101010']} />
           <Scene />
        </Canvas>
      </div>

      {/* UI Layer */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-end pb-24 pointer-events-none">
        <div className="relative group pointer-events-auto cursor-pointer">
           <div className="absolute -inset-2 bg-[#FF4500] blur-xl opacity-20 group-hover:opacity-60 transition-opacity duration-300" />
           <button className="relative bg-[#FF4500] text-[#2a1a0a] font-black italic text-4xl md:text-6xl px-12 py-4 transform -skew-x-12 hover:scale-105 transition-transform duration-150 border-4 border-transparent hover:border-white/20">
             <span className="relative z-10 drop-shadow-md">JOIN THE RAGE</span>
           </button>
        </div>
        <div className="mt-8 font-mono text-[#4A5D23] text-xs uppercase tracking-[0.5em] opacity-80">
          /// System Override /// Cactus Jack Corp
        </div>
      </div>
    </div>
  );
};

export default UtopiaCarPage;