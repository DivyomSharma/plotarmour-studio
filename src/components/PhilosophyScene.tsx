import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useDeviceCapability } from '@/hooks/useDeviceCapability';

/* ─── Wireframe sphere — the "world" ─── */
function WireframeSphere() {
    const meshRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = state.clock.elapsedTime * 0.06;
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.03) * 0.1;
        }
    });

    return (
        <group ref={meshRef} position={[0, 0, -4]}>
            {/* Primary sphere wireframe */}
            <lineSegments>
                <edgesGeometry args={[new THREE.IcosahedronGeometry(3.5, 1)]} />
                <lineBasicMaterial color="#2a2a3a" transparent opacity={0.35} />
            </lineSegments>

            {/* Inner sphere — finer detail */}
            <lineSegments>
                <edgesGeometry args={[new THREE.IcosahedronGeometry(2.2, 2)]} />
                <lineBasicMaterial color="#252535" transparent opacity={0.2} />
            </lineSegments>
        </group>
    );
}

/* ─── Orbital rings ─── */
function OrbitalRings() {
    const ring1Ref = useRef<THREE.Mesh>(null);
    const ring2Ref = useRef<THREE.Mesh>(null);
    const ring3Ref = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        const t = state.clock.elapsedTime;
        if (ring1Ref.current) {
            ring1Ref.current.rotation.z = t * 0.08;
            ring1Ref.current.rotation.x = 0.5;
        }
        if (ring2Ref.current) {
            ring2Ref.current.rotation.z = -t * 0.05;
            ring2Ref.current.rotation.x = 1.2;
            ring2Ref.current.rotation.y = t * 0.03;
        }
        if (ring3Ref.current) {
            ring3Ref.current.rotation.z = t * 0.04;
            ring3Ref.current.rotation.x = 0.8;
            ring3Ref.current.rotation.y = -t * 0.02;
        }
    });

    return (
        <group position={[0, 0, -4]}>
            <mesh ref={ring1Ref}>
                <torusGeometry args={[4.5, 0.015, 8, 80]} />
                <meshBasicMaterial color="#3d3d5a" transparent opacity={0.3} />
            </mesh>
            <mesh ref={ring2Ref}>
                <torusGeometry args={[5.2, 0.01, 8, 90]} />
                <meshBasicMaterial color="#353550" transparent opacity={0.2} />
            </mesh>
            <mesh ref={ring3Ref}>
                <torusGeometry args={[3.8, 0.012, 8, 70]} />
                <meshBasicMaterial color="#404060" transparent opacity={0.18} />
            </mesh>
        </group>
    );
}

/* ─── Orbiting nodes — tiny dots orbiting the sphere ─── */
function OrbitingNodes() {
    const groupRef = useRef<THREE.Group>(null);

    const nodes = useMemo(
        () => [
            { radius: 4.5, speed: 0.3, phase: 0, tilt: 0.5, size: 0.08 },
            { radius: 5.2, speed: -0.2, phase: 1.5, tilt: 1.2, size: 0.06 },
            { radius: 3.8, speed: 0.25, phase: 3.0, tilt: 0.8, size: 0.07 },
            { radius: 4.8, speed: -0.18, phase: 4.2, tilt: 0.3, size: 0.05 },
            { radius: 4.0, speed: 0.22, phase: 2.1, tilt: 1.0, size: 0.06 },
        ],
        []
    );

    useFrame((state) => {
        if (!groupRef.current) return;
        const t = state.clock.elapsedTime;

        groupRef.current.children.forEach((child, i) => {
            const n = nodes[i];
            const angle = t * n.speed + n.phase;
            child.position.x = Math.cos(angle) * n.radius;
            child.position.y = Math.sin(angle) * n.radius * Math.sin(n.tilt);
            child.position.z = Math.sin(angle) * n.radius * Math.cos(n.tilt) - 4;
        });
    });

    return (
        <group ref={groupRef}>
            {nodes.map((n, i) => (
                <mesh key={i}>
                    <sphereGeometry args={[n.size, 8, 8]} />
                    <meshStandardMaterial
                        color="#6a6a6a"
                        emissive="#4a4a4a"
                        emissiveIntensity={0.4}
                        roughness={0.5}
                        metalness={0.3}
                    />
                </mesh>
            ))}
        </group>
    );
}

/* ─── Floating crosses — tech markers ─── */
function TechMarkers() {
    const markers = useMemo(
        () => [
            { pos: [7, 3, -8] as [number, number, number] },
            { pos: [-7, -2, -6] as [number, number, number] },
            { pos: [5, -3, -10] as [number, number, number] },
            { pos: [-5, 4, -7] as [number, number, number] },
        ],
        []
    );

    return (
        <group>
            {markers.map((m, i) => (
                <group key={i} position={m.pos}>
                    <mesh rotation={[0, 0, Math.PI / 4]}>
                        <boxGeometry args={[0.4, 0.02, 0.02]} />
                        <meshBasicMaterial color="#2d2d40" transparent opacity={0.4} />
                    </mesh>
                    <mesh rotation={[0, 0, -Math.PI / 4]}>
                        <boxGeometry args={[0.4, 0.02, 0.02]} />
                        <meshBasicMaterial color="#2d2d40" transparent opacity={0.4} />
                    </mesh>
                    <mesh>
                        <sphereGeometry args={[0.03, 6, 6]} />
                        <meshBasicMaterial color="#4a4a6a" transparent opacity={0.5} />
                    </mesh>
                </group>
            ))}
        </group>
    );
}

/* ─── Mouse parallax ─── */
function ParallaxGroup({ children }: { children: React.ReactNode }) {
    const ref = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (!ref.current) return;
        ref.current.position.x = THREE.MathUtils.lerp(
            ref.current.position.x,
            state.pointer.x * 0.5,
            0.03
        );
        ref.current.position.y = THREE.MathUtils.lerp(
            ref.current.position.y,
            state.pointer.y * 0.3,
            0.03
        );
        ref.current.rotation.y = THREE.MathUtils.lerp(
            ref.current.rotation.y,
            state.pointer.x * 0.04,
            0.02
        );
    });

    return <group ref={ref}>{children}</group>;
}

/* ─── Scene ─── */
function PhilosophyScene() {
    return (
        <>
            <ambientLight intensity={0.15} />
            <directionalLight position={[5, 5, 5]} intensity={0.2} color="#aaaacc" />
            <pointLight position={[0, 0, -2]} intensity={0.1} color="#6666aa" />

            <ParallaxGroup>
                <WireframeSphere />
                <OrbitalRings />
                <OrbitingNodes />
                <TechMarkers />
            </ParallaxGroup>
        </>
    );
}

/* ─── Exported component ─── */
export function PhilosophyScene3D() {
    const { isLowEnd } = useDeviceCapability();

    // Skip WebGL on mobile/low-end
    if (isLowEnd) return null;

    return (
        <div className="absolute inset-0 z-0">
            <Suspense fallback={null}>
                <Canvas
                    camera={{ position: [0, 0, 8], fov: 50 }}
                    gl={{
                        antialias: false,
                        alpha: true,
                        powerPreference: 'high-performance',
                    }}
                    style={{ background: 'transparent' }}
                    dpr={[0.75, 1.25]}
                >
                    <PhilosophyScene />
                </Canvas>
            </Suspense>
        </div>
    );
}
