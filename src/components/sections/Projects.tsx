"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { SectionHeading } from "../ui/SectionHeading";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

type Category = "All" | "Construction" | "Design" | "Web";

interface Project {
    id: number;
    title: string;
    category: Exclude<Category, "All">;
    image: string;
    description: string;
    tags: string[];
}

const projects: Project[] = [
    {
        id: 1,
        title: "Emperor Palace Renovation",
        category: "Construction",
        image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1000&auto=format&fit=crop",
        description: "Structural renovation and historical preservation of the Emperor Haile Selassie Palace.",
        tags: ["Renovation", "Structural Eng", "Project Mgmt"],
    },
    {
        id: 2,
        title: "Modern Villa Complex",
        category: "Construction",
        image: "https://images.unsplash.com/photo-1600596542815-2495db98dada?q=80&w=1000&auto=format&fit=crop",
        description: "Design and construction supervision of a luxury residential complex.",
        tags: ["Construction", "Drainage Systems", "Concrete"],
    },
    {
        id: 3,
        title: "Eco-Friendly Office",
        category: "Design",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop",
        description: "Sustainable interior design concept optimizing natural light and airflow.",
        tags: ["Interior Design", "Green Building", "3D Rendering"],
    },
    {
        id: 4,
        title: "Tech Startup Brand",
        category: "Design",
        image: "https://images.unsplash.com/photo-1626785774573-4b7993143d2d?q=80&w=1000&auto=format&fit=crop",
        description: "Complete brand identity and visual language for a fintech startup.",
        tags: ["Branding", "Logo Design", "Typography"],
    },
    {
        id: 5,
        title: "E-Commerce Platform",
        category: "Web",
        image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?q=80&w=1000&auto=format&fit=crop",
        description: "Full-stack e-commerce solution with real-time inventory and payments.",
        tags: ["Next.js", "Stripe", "PostgreSQL"],
    },
    {
        id: 6,
        title: "3D Portfolio V1",
        category: "Web",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
        description: "Experimental 3D portfolio using Three.js and WebGL.",
        tags: ["Three.js", "React", "WebGL"],
    },
];

export function Projects() {
    const [activeCategory, setActiveCategory] = useState<Category>("All");

    const filteredProjects = projects.filter(
        (project) => activeCategory === "All" || project.category === activeCategory
    );

    return (
        <section id="projects" className="py-20 md:py-32 bg-[#0a0a0a]">
            <div className="container mx-auto px-6">
                <SectionHeading title="Selected Works" subtitle />

                {/* Filters */}
                <div className="flex flex-wrap gap-4 mb-12">
                    {["All", "Construction", "Design", "Web"].map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category as Category)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                                ? "bg-white text-black"
                                : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                key={project.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group relative h-[400px] overflow-hidden rounded-none bg-gray-900 cursor-pointer"
                            >
                                {/* Image */}
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                                />

                                {/* Overlay Content */}
                                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <span className="text-blue-500 text-sm font-mono tracking-widest uppercase mb-2 block">
                                            {project.category}
                                        </span>
                                        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                        <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-2">
                                            {project.description}
                                        </p>
                                        <div className="flex gap-2">
                                            {project.tags.map(tag => (
                                                <span key={tag} className="text-xs text-gray-500 border border-white/10 px-2 py-1 rounded">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Hover Border Effect */}
                                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/10 transition-colors duration-300 pointer-events-none" />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
