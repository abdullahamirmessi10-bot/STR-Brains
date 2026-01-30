"use client";

import { motion } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            const offset = 100;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        } else {
            window.location.href = href;
        }
    };

    return (
        <section className="relative min-h-screen w-full flex justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/bgupdated1.jpeg"
                    alt="Luxury Interior"
                    fill
                    priority
                    className="object-cover"
                    quality={90}
                    sizes="100vw"
                />
                {/* Modern Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0a0a0a]" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-center pt-40 md:pt-48">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-4 max-w-5xl mx-auto"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="inline-block px-4 py-1 border border-white/20 rounded-full bg-white/5 backdrop-blur-sm mb-2"
                    >
                        <span className="text-gold-light text-sm uppercase tracking-[0.2em] font-medium">
                            Property Management Redefined
                        </span>
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-tight text-white mb-2 drop-shadow-2xl">
                        Maximize Revenue. <br />
                        <span className="text-gold-gradient italic">Protect Your Property.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed font-light">
                        Earn more with 5-star hosting, data-driven revenue management, and 24/7 guest support.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-4">
                        <a
                            href="#contact"
                            onClick={(e) => handleScroll(e, "#contact")}
                            className="group relative px-8 py-4 bg-gold text-black font-semibold text-sm uppercase tracking-wider rounded-sm overflow-hidden transition-all hover:bg-white cursor-pointer"
                        >
                            <span className="relative z-10 group-hover:text-black transition-colors">Get a Free Income Estimate</span>
                            <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                        </a>

                        <a
                            href="#contact"
                            onClick={(e) => handleScroll(e, "#contact")}
                            className="px-8 py-4 border border-white/30 text-white font-semibold text-sm uppercase tracking-wider rounded-sm hover:bg-white/10 transition-all cursor-pointer"
                        >
                            Schedule a Call
                        </a>
                    </div>

                    {/* Trust Signals Strip */}
                    <div className="pt-12 md:pt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-white/80 max-w-4xl mx-auto">
                        <div className="flex flex-col items-center gap-1">
                            <span className="text-gold font-serif text-2xl">4.9★</span>
                            <span className="text-[10px] uppercase tracking-widest opacity-60">Avg Rating</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <span className="text-gold font-serif text-2xl">27+</span>
                            <span className="text-[10px] uppercase tracking-widest opacity-60">Properties Managed</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <span className="text-gold font-serif text-2xl">24/7</span>
                            <span className="text-[10px] uppercase tracking-widest opacity-60">Guest Support</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <span className="text-gold font-serif text-2xl">Top 1%</span>
                            <span className="text-[10px] uppercase tracking-widest opacity-60">Revenue Tools</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            >
                <div className="flex flex-col items-center gap-2 text-white/50">
                    <span className="text-[10px] uppercase tracking-widest">Scroll</span>
                    <ArrowDown className="animate-bounce" size={20} />
                </div>
            </motion.div>
        </section>
    );
}
