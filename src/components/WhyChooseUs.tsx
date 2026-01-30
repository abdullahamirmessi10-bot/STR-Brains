"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const features = [
    {
        title: "Affordability",
        description: "Our services come with a transparent, flat-fee pricing structure that makes professional Airbnb management affordable. No hidden fees or surprises - just straightforward, cost-effective solutions."
    },
    {
        title: "End-to-End Cohosting",
        description: "From online operations to in-person inspections with boots on the grounds relationships, we take care of it all. You can rest easy knowing that every detail of your Airbnb management is in capable hands."
    },
    {
        title: "Maintenance and Turnovers",
        description: "Through our network of trusted partners, we ensure your property remains in top condition. From routine cleaning to comprehensive turnovers, we maintain your property to the highest standard."
    },
    {
        title: "Regular Property Check-ups",
        description: "With our scheduled maintenance check-ups every 90 days, we keep a close eye on your property. This includes thorough walk-throughs, checking for damages, inspecting AC systems, electricals, and more with our partners."
    },
    {
        title: "Subscription-Based Model",
        description: "Our unique subscription model means you only pay for what you need. With a range of customizable plans, we provide the flexibility you need to manage your short-term rental effectively."
    },
    {
        title: "Hassle-Free Experience",
        description: "We take the stress out of short-term rental management. From managing bookings and guest communication to handling maintenance and turnovers, we allow you to focus on what matters most - growing your business."
    }
];

export default function WhyChooseUs() {
    return (
        <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
             {/* Background Ambience */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <motion.span 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gold text-sm uppercase tracking-widest font-semibold block mb-4"
                    >
                        Why Choose Us
                    </motion.span>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-serif text-white mb-6"
                    >
                        The STR Brains <span className="text-white/40">Advantage</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors duration-300 group"
                        >
                            <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/10 text-gold group-hover:bg-gold group-hover:text-black transition-colors duration-300">
                                <CheckCircle2 size={24} />
                            </div>
                            <h3 className="text-xl font-serif text-white mb-4 group-hover:text-gold transition-colors duration-300">
                                {feature.title}
                            </h3>
                            <p className="text-white/60 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
