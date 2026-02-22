import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

// Wireframe room/corridor geometry - ghost-like level blockout
function WireframeWorld() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.03;
      groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.03) * 0.015;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -12]}>
      {/* Large room wireframe - more visible */}
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(18, 10, 25)]} />
        <lineBasicMaterial color="#3d3d3d" transparent opacity={0.6} />
      </lineSegments>

      {/* Inner corridor */}
      <group position={[0, -1.5, 4]}>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(7, 5, 12)]} />
          <lineBasicMaterial color="#333333" transparent opacity={0.5} />
        </lineSegments>
      </group>

      {/* Distant room - left */}
      <group position={[-10, 2, -6]}>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(8, 6, 10)]} />
          <lineBasicMaterial color="#2a2a2a" transparent opacity={0.4} />
        </lineSegments>
      </group>

      {/* Distant room - right */}
      <group position={[10, -1, -4]} rotation={[0, 0.2, 0]}>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(6, 5, 8)]} />
          <lineBasicMaterial color="#2a2a2a" transparent opacity={0.35} />
        </lineSegments>
      </group>

      {/* Abstract geometry - level blockout feel */}
      <group position={[8, 0, 2]} rotation={[0, 0.3, 0]}>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(5, 3.5, 6)]} />
          <lineBasicMaterial color="#383838" transparent opacity={0.45} />
        </lineSegments>
      </group>
    </group>
  );
}

// Modular frames - floating rectangles representing scenes/panels - MORE VISIBLE
function ModularFrames() {
  const groupRef = useRef<THREE.Group>(null);

  const frames = useMemo(() => [
    { pos: [5, 2.5, -2] as [number, number, number], size: [3, 2, 0.08] as [number, number, number], solid: true },
    { pos: [-6, 1.5, -4] as [number, number, number], size: [3.5, 2.2, 0.05] as [number, number, number], solid: false },
    { pos: [7, -1, -3] as [number, number, number], size: [2, 2, 0.05] as [number, number, number], solid: true },
    { pos: [-4, -2.5, -1] as [number, number, number], size: [2.5, 1.5, 0.04] as [number, number, number], solid: false },
    { pos: [3, 3.5, -5] as [number, number, number], size: [2.2, 1.5, 0.04] as [number, number, number], solid: false },
    { pos: [-7, 3, -3] as [number, number, number], size: [1.8, 1.8, 0.05] as [number, number, number], solid: true },
    { pos: [0, -3, -2] as [number, number, number], size: [4, 0.1, 0.1] as [number, number, number], solid: true },
  ], []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const offset = i * 0.5;
        child.position.y += Math.sin(state.clock.elapsedTime * 0.4 + offset) * 0.002;
        child.rotation.y = Math.sin(state.clock.elapsedTime * 0.15 + offset) * 0.03;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {frames.map((frame, i) => (
        <group key={i} position={frame.pos}>
          {frame.solid ? (
            <mesh>
              <boxGeometry args={frame.size} />
              <meshStandardMaterial
                color="#1f1f1f"
                roughness={0.9}
                metalness={0.15}
                transparent
                opacity={0.75}
              />
            </mesh>
          ) : (
            <lineSegments>
              <edgesGeometry args={[new THREE.BoxGeometry(...frame.size)]} />
              <lineBasicMaterial color="#4a4a4a" transparent opacity={0.65} />
            </lineSegments>
          )}
          {/* Add subtle glow outline to solid frames */}
          {frame.solid && (
            <lineSegments>
              <edgesGeometry args={[new THREE.BoxGeometry(frame.size[0] + 0.02, frame.size[1] + 0.02, frame.size[2] + 0.02)]} />
              <lineBasicMaterial color="#555555" transparent opacity={0.4} />
            </lineSegments>
          )}
        </group>
      ))}
    </group>
  );
}

// Blueprint grid overlay - MORE VISIBLE
function BlueprintGrid() {
  const gridRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.rotation.x = Math.PI / 2 + Math.sin(state.clock.elapsedTime * 0.02) * 0.02;
    }
  });

  return (
    <group ref={gridRef} position={[0, -4, -3]} rotation={[Math.PI / 2, 0, 0]}>
      <gridHelper args={[40, 40, '#2a2a2a', '#1a1a1a']} />
      {/* Secondary finer grid */}
      <gridHelper args={[40, 80, '#1f1f1f', '#151515']} position={[0, 0.01, 0]} />
    </group>
  );
}

// Core nodes with connections - MORE VISIBLE with glow
function CoreNodes() {
  const nodesRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => [
    { pos: [0, 0, -6] as [number, number, number], size: 0.2, pulse: 1 },
    { pos: [4, 1.5, -8] as [number, number, number], size: 0.15, pulse: 1.2 },
    { pos: [-3.5, 2, -5] as [number, number, number], size: 0.18, pulse: 0.8 },
    { pos: [3, -2, -4] as [number, number, number], size: 0.12, pulse: 1.1 },
    { pos: [-4, -1.5, -7] as [number, number, number], size: 0.14, pulse: 0.9 },
    { pos: [5.5, 2.5, -10] as [number, number, number], size: 0.1, pulse: 1.3 },
    { pos: [-5.5, 3, -9] as [number, number, number], size: 0.12, pulse: 1.0 },
    { pos: [2, -3, -5] as [number, number, number], size: 0.1, pulse: 1.15 },
  ], []);

  // Create connection lines between nodes
  const connections = useMemo(() => {
    const lines: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 6], [3, 4], [5, 6], [3, 7], [0, 7]
    ];
    return lines;
  }, []);

  useFrame((state) => {
    if (nodesRef.current) {
      nodesRef.current.children.forEach((node, i) => {
        if (node instanceof THREE.Mesh && nodes[i]) {
          const pulse = nodes[i].pulse;
          const scale = 1 + Math.sin(state.clock.elapsedTime * pulse * 1.5) * 0.25;
          node.scale.setScalar(scale);
        }
      });
    }
  });

  return (
    <group>
      {/* Connection lines - using drei Line component */}
      {connections.map(([from, to], i) => (
        <Line
          key={`line-${i}`}
          points={[nodes[from].pos, nodes[to].pos]}
          color="#3a3a3a"
          lineWidth={1}
          transparent
          opacity={0.45}
        />
      ))}

      {/* Nodes - brighter with glow effect */}
      <group ref={nodesRef}>
        {nodes.map((node, i) => (
          <mesh key={i} position={node.pos}>
            <sphereGeometry args={[node.size, 16, 16]} />
            <meshStandardMaterial
              color="#5a5a5a"
              emissive="#4a4a4a"
              emissiveIntensity={0.5}
              roughness={0.5}
              metalness={0.4}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// Technical markers - larger and more visible
function TechMarkers() {
  const groupRef = useRef<THREE.Group>(null);

  const markers = useMemo(() => [
    { pos: [8, 3.5, -6] as [number, number, number] },
    { pos: [-8, -2.5, -4] as [number, number, number] },
    { pos: [6, -3.5, -8] as [number, number, number] },
    { pos: [-6, 4.5, -5] as [number, number, number] },
    { pos: [0, 4, -7] as [number, number, number] },
  ], []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      {markers.map((marker, i) => (
        <group key={i} position={marker.pos}>
          {/* Cross marker - larger */}
          <mesh rotation={[0, 0, Math.PI / 4]}>
            <boxGeometry args={[0.5, 0.03, 0.03]} />
            <meshBasicMaterial color="#3a3a3a" transparent opacity={0.6} />
          </mesh>
          <mesh rotation={[0, 0, -Math.PI / 4]}>
            <boxGeometry args={[0.5, 0.03, 0.03]} />
            <meshBasicMaterial color="#3a3a3a" transparent opacity={0.6} />
          </mesh>
          {/* Center dot */}
          <mesh>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshBasicMaterial color="#4a4a4a" transparent opacity={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// Floating horizontal lines - additional visual element
function FloatingLines() {
  const lines = useMemo(() => [
    { start: [-10, 2, -8] as [number, number, number], end: [-4, 2, -8] as [number, number, number] },
    { start: [4, -1, -6] as [number, number, number], end: [10, -1, -6] as [number, number, number] },
    { start: [-8, -3, -5] as [number, number, number], end: [-2, -3, -5] as [number, number, number] },
    { start: [2, 3, -7] as [number, number, number], end: [8, 3, -7] as [number, number, number] },
  ], []);

  return (
    <group>
      {lines.map((line, i) => (
        <Line
          key={i}
          points={[line.start, line.end]}
          color="#2d2d2d"
          lineWidth={1}
          transparent
          opacity={0.5}
        />
      ))}
    </group>
  );
}

// Mouse and scroll parallax controller
function ParallaxController({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  useFrame((state) => {
    if (groupRef.current) {
      // Mouse parallax - more responsive
      const x = (state.pointer.x * viewport.width) / 20;
      const y = (state.pointer.y * viewport.height) / 20;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, x, 0.04);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, y, 0.04);

      // Subtle rotation based on mouse
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.08,
        0.03
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.05,
        0.03
      );
    }
  });

  return <group ref={groupRef}>{children}</group>;
}

// Main scene composition
function Scene() {
  return (
    <>
      {/* Brighter ambient lighting */}
      <ambientLight intensity={0.25} />
      <directionalLight position={[10, 10, 5]} intensity={0.4} color="#ffffff" />
      <directionalLight position={[-10, -5, -10]} intensity={0.15} color="#888888" />
      {/* Additional point lights for depth */}
      <pointLight position={[0, 0, -5]} intensity={0.2} color="#666666" />

      <ParallaxController>
        <WireframeWorld />
        <ModularFrames />
        <BlueprintGrid />
        <CoreNodes />
        <TechMarkers />
        <FloatingLines />
      </ParallaxController>
    </>
  );
}

// Lightweight static fallback for mobile/low-end devices
function StaticHeroBackground() {
  return (
    <div className="absolute inset-0">
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />
      {/* Subtle radial depth glow */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at 60% 40%, rgba(50,50,70,0.15) 0%, transparent 60%)'
      }} />
    </div>
  );
}

export function HeroScene() {
  const { isLowEnd } = useDeviceCapability();

  // Mobile / low-end: skip WebGL entirely
  if (isLowEnd) return <StaticHeroBackground />;

  return (
    <div className="absolute inset-0 z-0">
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 55 }}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: 'high-performance'
          }}
          style={{ background: 'transparent' }}
          dpr={[0.75, 1.25]}
        >
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  );
}
