"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Hammer, Monitor, Palette } from "lucide-react";

const skillCategories = [
    {
        title: "Engineering",
        icon: Hammer,
        description: "Structural analysis, site supervision, and project management.",
        skills: ["Construction Mgmt", "Structural Design", "AutoCAD / Revit", "Cost Estimation", "Site Safety"],
    },
    {
        title: "Design",
        icon: Palette,
        description: "Visual storytelling and user-centered interface design.",
        skills: ["UI/UX Design", "3D Modeling", "Motion Graphics", "Brand Identity", "Figma / Blender"],
    },
    {
        title: "Web Dev",
        icon: Monitor,
        description: "Building performant, interactive, and scalable web applications.",
        skills: ["Next.js / React", "TypeScript", "Three.js / WebGL", "Tailwind CSS", "Node.js"],
    },
];

export function Skills() {
    return (
        <section id="skills" className="py-20 md:py-32 bg-[#0d0d0d]">
            <div className="container mx-auto px-6">
                <SectionHeading title="Expertise" subtitle />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="group p-8 border border-white/5 bg-white/5 hover:bg-white/10 transition-colors backdrop-blur-sm rounded-none relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <category.icon className="w-10 h-10 text-blue-500 mb-6" />

                            <h3 className="text-2xl font-bold mb-4">{category.title}</h3>
                            <p className="text-gray-400 mb-8 h-12">{category.description}</p>

                            <ul className="space-y-2">
                                {category.skills.map((skill) => (
                                    <li key={skill} className="flex items-center text-sm text-gray-300">
                                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3" />
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
