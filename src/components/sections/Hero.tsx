"use client";

import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import dynamic from "next/dynamic";

const Scene = dynamic(() => import("@/components/3d/Scene").then((mod) => mod.Scene), {
    ssr: false,
    loading: () => null
});

export function Hero() {
    return (
        <section className="relative h-screen w-full overflow-hidden bg-black flex flex-col md:flex-row items-center justify-center">
            {/* Text Content */}
            <div className="container mx-auto px-6 z-10 grid grid-cols-1 md:grid-cols-2 gap-12 h-full items-center pointer-events-none">
                <motion.div
                    className="flex flex-col gap-6 pointer-events-auto"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <div className="overflow-hidden">
                        <motion.h1
                            className="text-5xl md:text-7xl font-bold tracking-tighter text-white leading-[1.1]"
                            initial={{ y: 100 }}
                            animate={{ y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        >
                            Engineer.
                            <br />
                            <span className="text-gray-400">Designer.</span>
                            <br />
                            <span className="text-blue-500">Builder.</span>
                        </motion.h1>
                    </div>

                    <motion.p
                        className="text-gray-400 max-w-md text-lg leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                    >
                        Construction Engineering graduate with real site experience, combined with graphic design and web development. I build structures, brands, and digital products that perform in the real world.
                    </motion.p>

                    <motion.div
                        className="flex gap-4 pt-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                    >
                        <a
                            href="#projects"
                            className="px-8 py-3 bg-white text-black font-semibold rounded-none hover:bg-gray-200 transition-colors"
                        >
                            View Projects
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-3 border border-white/20 text-white font-semibold rounded-none hover:bg-white/10 transition-colors backdrop-blur-sm"
                        >
                            Contact
                        </a>
                    </motion.div>
                </motion.div>

                {/* Placeholder for right side if needed, currently 3D canvas takes full background but focused right */}
                <div className="hidden md:block"></div>
            </div>

            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                    <Suspense fallback={null}>
                        <Scene />
                    </Suspense>
                </Canvas>
            </div>

            {/* Visual Overlays */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none" />
        </section>
    );
}
