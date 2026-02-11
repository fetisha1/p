"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function GeometricObject() {
    const meshRef = useRef<THREE.Group>(null);
    const [hovered, setHover] = useState(false);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.1;
            meshRef.current.rotation.x += delta * 0.05;
        }
    });

    return (
        <group
            ref={meshRef}
            position={[2, 0, 0]} /* Offset to the right */
            onPointerOver={() => setHover(true)}
            onPointerOut={() => setHover(false)}
            scale={hovered ? 1.1 : 1}
        >
            {/* Abstract Geometric Structure - Nested Wireframes */}

            {/* Update: Using standard geometries for now to avoid dependency issues if not installed */}

            {/* Outer Icosahedron Wireframe */}
            <mesh>
                <icosahedronGeometry args={[1.5, 0]} />
                <meshStandardMaterial
                    color={hovered ? "#00f0ff" : "#ffffff"}
                    wireframe
                    emissive={hovered ? "#00f0ff" : "black"}
                    emissiveIntensity={0.5}
                    transparent
                    opacity={0.3}
                />
            </mesh>

            {/* Inner Octahedron Solid */}
            <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
                <octahedronGeometry args={[0.8, 0]} />
                <meshPhysicalMaterial
                    color="#111"
                    metalness={1}
                    roughness={0.2}
                    clearcoat={1}
                    clearcoatRoughness={0.1}
                />
            </mesh>

            {/* Floating Ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[2, 0.02, 16, 100]} />
                <meshStandardMaterial color="#333" />
            </mesh>
        </group>
    );
}
