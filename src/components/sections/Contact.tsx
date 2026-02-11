"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
    return (
        <section id="contact" className="py-20 md:py-32 bg-[#0a0a0a]">
            <div className="container mx-auto px-6">
                <SectionHeading title="Get In Touch" subtitle />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="space-y-8"
                    >
                        <p className="text-gray-400 text-lg">
                            Interested in working together? I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-center space-x-4 text-gray-300">
                                <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full">
                                    <Mail className="w-5 h-5 text-blue-500" />
                                </div>
                                <a href="mailto:fetimusti24@gmail.com" className="hover:text-white transition-colors">fetimusti24@gmail.com</a>
                            </div>
                            <div className="flex items-center space-x-4 text-gray-300">
                                <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full">
                                    <MapPin className="w-5 h-5 text-blue-500" />
                                </div>
                                <span>Addis Ababa, Ethiopia</span>
                            </div>
                            <div className="flex items-center space-x-4 text-gray-300">
                                <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full">
                                    <Phone className="w-5 h-5 text-blue-500" />
                                </div>
                                <a href="tel:+251967576210" className="hover:text-white transition-colors">+251 967 576 210</a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Simple Form */}
                    <motion.form
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-6"
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <div>
                            <input
                                type="text"
                                placeholder="Name"
                                className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-blue-500 focus:outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-blue-500 focus:outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <textarea
                                rows={4}
                                placeholder="Message"
                                className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-blue-500 focus:outline-none transition-colors resize-none"
                            />
                        </div>

                        <button
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 transition-colors"
                        >
                            Send Message
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}
