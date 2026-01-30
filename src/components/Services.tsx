"use client";

import { motion } from "framer-motion";
import {
    TrendingUp,
    LayoutTemplate,
    MessageSquare,
    SprayCan,
    Wrench,
    LayoutDashboard,
    Check
} from "lucide-react";

// Operational Pillars
const services = [
    {
        id: "revenue-management",
        title: "Revenue Management",
        icon: TrendingUp,
        description: "We use dynamic pricing algorithms to adjust rates daily based on demand, local events, and market trends to maximize your occupancy and income.",
        features: ["Dynamic Pricing Strategy", "Market Analysis", "Occupancy Optimization"]
    },
    {
        id: "listing-optimization",
        title: "Listing Optimization",
        icon: LayoutTemplate,
        description: "Stand out in crowded markets. We craft compelling copy, arrange professional photography, and optimize SEO tailored for Airbnb & Vrbo algorithms.",
        features: ["Professional Photography", "SEO Copywriting", "Multi-Platform Sync"]
    },
    {
        id: "guest-messaging",
        title: "Guest Messaging",
        icon: MessageSquare,
        description: "Fast responses lead to happy guests. Our team handles 100% of guest communication 24/7, from pre-booking inquiries to post-stay reviews.",
        features: ["24/7 Response Team", "Screening Vetting", "Review Management"]
    },
    {
        id: "cleaning-turnovers",
        title: "Cleaning & Turnovers",
        icon: SprayCan,
        description: "Spotless properties earn 5-star reviews. We coordinate rigorous professional cleaning and inspections between every single stay.",
        features: ["Hotel-Grade Cleaning", "Stocking Essentials", "Damage Inspection"]
    },
    {
        id: "maintenance-coordination",
        title: "Maintenance Coordination",
        icon: Wrench,
        description: "Protect your asset. We proactively handle routine maintenance and coordinate emergency repairs with trusted local contractors.",
        features: ["24/7 Emergency Support", "Routine Preventative Checks", "Vendor Management"]
    },
    {
        id: "owner-dashboard",
        title: "Owner Dashboard",
        icon: LayoutDashboard,
        description: "Total transparency at your fingertips. Track your earnings, view upcoming bookings, and see maintenance updates in real-time.",
        features: ["Real-Time Financials", "Booking Calendar", "Performance Reports"]
    }
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-gold text-sm uppercase tracking-widest font-semibold block mb-4">Operational Excellence</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
                        Complete Management. <br />
                        <span className="text-white/40">Zero Headaches.</span>
                    </h2>
                    <p className="text-white/60 font-light text-lg">
                        We handle the daily grind so you can enjoy the passive income.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
                        >
                            <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform duration-300">
                                <service.icon size={28} />
                            </div>

                            <h3 className="text-xl font-serif text-white mb-3 group-hover:text-gold transition-colors">{service.title}</h3>
                            <p className="text-white/60 text-sm leading-relaxed mb-6">
                                {service.description}
                            </p>

                            <ul className="space-y-3 border-t border-white/5 pt-6">
                                {service.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-xs font-medium text-white/50">
                                        <Check size={14} className="text-gold shrink-0" />
                                        <span>{feature}</span>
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
