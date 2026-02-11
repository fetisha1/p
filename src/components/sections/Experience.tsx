"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";

const experienceData = [
    {
        year: "2024 - Present",
        role: "Freelance Developer & Designer",
        company: "Self-Employed",
        description: "Building custom web solutions and brand identities for international clients. Specializing in 3D web experiences.",
    },
    {
        year: "2023",
        role: "Site Engineer (Intern)",
        company: "Global General Construction Plc",
        description: "Supervised renovation works at Emperor Haile Selassie Palace. Managed site logistics and quality control.",
    },
    {
        year: "2022",
        role: "Junior Web Developer",
        company: "Tech Agency",
        description: "Developed responsive frontend interfaces using React and Tailwind CSS. Collaborated with design teams.",
    },
    {
        year: "2019 - 2023",
        role: "BSc Construction Engineering",
        company: "Addis Ababa University",
        description: "specializing in structural analysis, project management, and sustainable building practices.",
    },
];

export function Experience() {
    return (
        <section id="experience" className="py-20 md:py-32 bg-[#0d0d0d]">
            <div className="container mx-auto px-6">
                <SectionHeading title="Journey" subtitle />

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-white/10 transform -translate-x-1/2 hidden md:block" />

                    <div className="space-y-12">
                        {experienceData.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`flex flex-col md:flex-row gap-8 md:gap-0 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Content */}
                                <div className="flex-1">
                                    <div className={`p-6 border border-white/5 bg-white/5 hover:bg-white/10 transition-colors ${index % 2 === 0 ? "md:ml-12" : "md:mr-12"
                                        }`}>
                                        <span className="text-blue-500 font-mono text-sm mb-2 block">{item.year}</span>
                                        <h3 className="text-xl font-bold text-white mb-1">{item.role}</h3>
                                        <h4 className="text-gray-400 text-sm mb-4">{item.company}</h4>
                                        <p className="text-gray-400 text-sm leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Center Dot */}
                                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-black border-2 border-blue-500 rounded-full transform -translate-x-[5px] md:-translate-x-1/2 mt-6 z-10 hidden md:block" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
