"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ShieldCheck, DollarSign, FileCheck } from "lucide-react";

export default function AirCoverProof() {
    return (
        <section className="py-24 bg-[#0a0a0a] relative overflow-hidden border-t border-white/5">
            {/* Background Ambience */}
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Content Side */}
                    <div className="lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-gold text-sm uppercase tracking-widest font-semibold block mb-4">
                                Claims Management
                            </span>
                            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
                                We Fight For <br />
                                <span className="text-white/40">Your Revenue.</span>
                            </h2>
                            <p className="text-white/60 text-lg leading-relaxed mb-8">
                                Damages happen, but you shouldn't pay for them. Our team manages the entire AirCover claims process—from documentation to negotiation—ensuring you get reimbursed for every dollar you deserve.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gold shrink-0">
                                        <ShieldCheck size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-medium text-lg mb-1">Full protection Coverage</h4>
                                        <p className="text-white/50 text-sm">We document everything before and after stays to ensure indisputable proof.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gold shrink-0">
                                        <FileCheck size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-medium text-lg mb-1">Expert Negotiation</h4>
                                        <p className="text-white/50 text-sm">We handle all communication with Airbnb support to push claims through quickly.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Image/Proof Side */}
                    <div className="lg:w-1/2 relative">
                        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="bg-white/5 p-2 rounded-2xl border border-white/10"
                            >
                                <div className="relative h-96 w-full rounded-xl overflow-hidden bg-white/5">
                                    <Image
                                        src="/images/proof/aircover-1.jpg"
                                        alt="Airbnb Reimbursement Proof $995"
                                        fill
                                        className="object-contain hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-4 text-center">
                                    <span className="text-gold font-bold text-xl block">$995.00</span>
                                    <span className="text-white/40 text-xs uppercase tracking-wider">Recovered</span>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                                className="bg-white/5 p-2 rounded-2xl border border-white/10 mt-12 sm:mt-0"
                            >
                                <div className="relative h-96 w-full rounded-xl overflow-hidden bg-white/5">
                                    <Image
                                        src="/images/proof/aircover-2.jpg"
                                        alt="Airbnb Reimbursement Proof $518"
                                        fill
                                        className="object-contain hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-4 text-center">
                                    <span className="text-gold font-bold text-xl block">$518.98</span>
                                    <span className="text-white/40 text-xs uppercase tracking-wider">Recovered</span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
