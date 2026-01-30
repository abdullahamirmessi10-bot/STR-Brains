"use client";

import { motion } from "framer-motion";
import { Check, Info } from "lucide-react";


const plans = [
    {
        name: "Basic Plan",
        price: "$250",
        period: "per property / month",
        features: [
            "24/7 guest communication",
            "Text support",
            "Airbnb & Vrbo listing support",
            "Listing setup & management",
            "Weekly marketing optimizations"
        ],
        cta: "Get Started",
        popular: false
    },
    {
        name: "Premium Plan",
        price: "$360",
        period: "per property / month",
        features: [
            "24/7 guest communication",
            "Text support",
            "Airbnb & Vrbo listing support",
            "Listing setup & management",
            "Weekly marketing optimizations",
            "Dynamic pricing",
            "Cleaning & turnover coordination",
            "Inventory management",
            "Maintenance coordination",
            "Revenue management"
        ],
        cta: "Get Started",
        popular: true
    },
    {
        name: "Customized Plan",
        price: "Custom",
        period: "Tailored to your needs",
        features: [
            "Tailored services to meet specific client needs",
            "Dedicated account manager",
            "Portfolio strategy consultation",
            "Custom reporting cadence",
            "Priority support access"
        ],
        cta: "Contact Team",
        popular: false
    }
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <span className="text-gold text-sm uppercase tracking-widest font-semibold block mb-4">Pricing</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
                        Transparent <span className="text-white/40">Value</span>
                    </h2>
                    <p className="text-white/60 font-light">
                        Choose the plan that fits your property management needs. No hidden fees.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`p-8 rounded-2xl border transition-all duration-300 relative group flex flex-col ${plan.popular
                                ? "bg-white/10 border-gold/50 shadow-2xl shadow-gold/5"
                                : "bg-white/5 border-white/10 hover:border-gold/30 hover:bg-white/10"
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-black text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                                    Most Popular
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="text-xl font-serif text-white mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1">
                                    <span className={`text-4xl font-bold ${plan.popular ? 'text-gold' : 'text-white'}`}>
                                        {plan.price}
                                    </span>
                                    {plan.price !== "Custom" && <span className="text-white/40 text-sm">/mo</span>}
                                </div>
                                <p className="text-white/40 text-xs mt-2">{plan.period}</p>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-white/70">
                                        <Check className={`shrink-0 w-5 h-5 ${plan.popular ? 'text-gold' : 'text-white/30'}`} />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="#contact"
                                className={`w-full py-4 rounded-lg font-bold uppercase tracking-widest text-xs transition-all text-center block ${plan.popular
                                    ? "bg-gold text-black hover:bg-white"
                                    : "bg-white/10 text-white hover:bg-white hover:text-black"
                                    }`}
                            >
                                {plan.cta}
                            </a>

                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
