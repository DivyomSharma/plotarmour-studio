import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function Box({ position, size, speed = 1 }: { position: [number, number, number]; size: [number, number, number]; speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3 * speed) * 0.1;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1 * speed;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={size} />
        <meshStandardMaterial color="#ffffff" roughness={0.9} metalness={0.1} />
      </mesh>
    </Float>
  );
}

function Torus({ position, args, speed = 1 }: { position: [number, number, number]; args: [number, number, number, number]; speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * speed;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.4 * speed) * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={args} />
        <meshStandardMaterial color="#e5e5e5" roughness={0.85} metalness={0.15} />
      </mesh>
    </Float>
  );
}

function Cylinder({ position, args, rotation, speed = 1 }: { position: [number, number, number]; args: [number, number, number, number]; rotation?: [number, number, number]; speed?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.25 * speed) * 0.15;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
      <mesh ref={meshRef} position={position} rotation={rotation}>
        <cylinderGeometry args={args} />
        <meshStandardMaterial color="#d4d4d4" roughness={0.95} metalness={0.05} />
      </mesh>
    </Float>
  );
}

function Frame({ position, speed = 1 }: { position: [number, number, number]; speed?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15 * speed;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2 * speed) * 0.1;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.5}>
      <group ref={groupRef} position={position}>
        <mesh position={[0, 0.9, 0]}>
          <boxGeometry args={[2, 0.15, 0.15]} />
          <meshStandardMaterial color="#a3a3a3" roughness={0.9} metalness={0.1} />
        </mesh>
        <mesh position={[0, -0.9, 0]}>
          <boxGeometry args={[2, 0.15, 0.15]} />
          <meshStandardMaterial color="#a3a3a3" roughness={0.9} metalness={0.1} />
        </mesh>
        <mesh position={[0.9, 0, 0]}>
          <boxGeometry args={[0.15, 1.95, 0.15]} />
          <meshStandardMaterial color="#a3a3a3" roughness={0.9} metalness={0.1} />
        </mesh>
        <mesh position={[-0.9, 0, 0]}>
          <boxGeometry args={[0.15, 1.95, 0.15]} />
          <meshStandardMaterial color="#a3a3a3" roughness={0.9} metalness={0.1} />
        </mesh>
      </group>
    </Float>
  );
}

function MouseParallax({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  
  useFrame((state) => {
    if (groupRef.current) {
      const x = (state.pointer.x * viewport.width) / 20;
      const y = (state.pointer.y * viewport.height) / 20;
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, x, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, y, 0.05);
    }
  });

  return <group ref={groupRef}>{children}</group>;
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} color="#ffffff" />
      <directionalLight position={[-10, -10, -5]} intensity={0.3} color="#a3a3a3" />
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#ffffff" />
      
      <MouseParallax>
        {/* Hoodie representation - large box */}
        <Box position={[3, 1, -2]} size={[1.5, 2, 0.8]} speed={0.8} />
        
        {/* T-shirt representation - flat box */}
        <Box position={[-3.5, -0.5, -1]} size={[1.8, 1.4, 0.3]} speed={1.2} />
        
        {/* Fabric roll - cylinder */}
        <Cylinder position={[4, -1.5, 0]} args={[0.4, 0.4, 2.5, 32]} rotation={[0, 0, Math.PI / 4]} speed={0.9} />
        
        {/* Package box */}
        <Box position={[-2.5, 2, -3]} size={[1.2, 1.2, 1.2]} speed={0.7} />
        
        {/* Abstract geometric frame */}
        <Frame position={[2, -2, -1]} speed={1.1} />
        
        {/* Decorative torus */}
        <Torus position={[-4, 1.5, -2]} args={[0.6, 0.15, 16, 48]} speed={1.3} />
        
        {/* Small accent cubes */}
        <Box position={[5, 0.5, -4]} size={[0.5, 0.5, 0.5]} speed={1.5} />
        <Box position={[-5, -1, -3]} size={[0.4, 0.4, 0.4]} speed={1.4} />
      </MouseParallax>
    </>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 10], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  );
}
