"use client";

import { OrbitControls, Environment, Float } from "@react-three/drei";
import { GeometricObject } from "./GeometricObject";

export function Scene() {
    return (
        <>
            <color attach="background" args={["#0a0a0a"]} />

            {/* Lights */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#00f0ff" />

            {/* Environment */}
            <Environment preset="city" />

            {/* Objects */}
            <Float
                speed={2}
                rotationIntensity={0.5}
                floatIntensity={0.5}
            >
                <GeometricObject />
            </Float>

            {/* Controls - restricted for cinematic feel */}
            <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
                maxPolarAngle={Math.PI / 1.5}
                minPolarAngle={Math.PI / 3}
            />
        </>
    );
}
