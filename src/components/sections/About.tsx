"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";

export function About() {
    return (
        <section id="about" className="py-20 md:py-32 bg-[#0a0a0a]">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
                    <div>
                        <SectionHeading title="About Me" subtitle />
                        <motion.div
                            className="space-y-6 text-gray-400 text-lg leading-relaxed"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <p>
                                I am a multidisciplinary engineer and designer, bridging the architectural precision of physical construction with the limitless potential of digital experiences. With a BSc in Construction Engineering from Addis Ababa University, I synthesize technical rigor with modern web development to build immersive, high-performance environments.
                            </p>
                            <p>
                                My foundation in engineering instilled a deep commitment to structural integrity, precision, and durability—principles that now define my approach to software. Whether I'm calculating complex structural loads or optimizing real-time 3D render cycles, my objective is consistent: absolute performance and technical elegance.
                            </p>
                            <p>
                                From the heritage-driven restoration of the Emperor Haile Selassie Palace to the creation of futuristic 3D digital interfaces, I thrive at the junction of technical complexity and creative vision, transforming ambitious concepts into tangible reality.
                            </p>
                        </motion.div>
                    </div>

                    <motion.div
                        className="relative group cursor-default"
                        whileHover="hover"
                    >
                        {/* Abstract visual representation of "Structure" */}
                        <div className="aspect-square relative flex items-center justify-center">
                            <motion.div
                                className="absolute w-3/4 h-3/4 border border-blue-500/30 rounded-full"
                                animate={{ rotate: 360 }}
                                variants={{
                                    hover: { scale: 1.1, borderColor: "rgba(59, 130, 246, 0.5)" }
                                }}
                                transition={{ duration: 20, rotate: { repeat: Infinity, ease: "linear" } }}
                            />
                            <motion.div
                                className="absolute w-2/3 h-2/3 border border-white/10 rounded-full"
                                animate={{ rotate: -360 }}
                                variants={{
                                    hover: { scale: 1.05, borderColor: "rgba(255, 255, 255, 0.2)" }
                                }}
                                transition={{ duration: 15, rotate: { repeat: Infinity, ease: "linear" } }}
                            />
                            <motion.div
                                className="absolute w-1/2 h-1/2 bg-gradient-to-tr from-blue-900/20 to-transparent rounded-full blur-2xl"
                                variants={{
                                    hover: { scale: 1.2, opacity: 0.8 }
                                }}
                            />
                            <motion.div
                                className="text-8xl font-bold text-white/5 select-none transition-all duration-500"
                                variants={{
                                    hover: {
                                        color: "rgba(255, 255, 255, 0.15)",
                                        textShadow: "0 0 20px rgba(59, 130, 246, 0.5), 0 0 40px rgba(59, 130, 246, 0.2)"
                                    }
                                }}
                            >
                                BUILD
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
