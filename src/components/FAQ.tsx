"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

// FAQ Data
const faqs = [
    {
        question: "How Do You Manage Vendors?",
        answer: "We have a vendor management team for sourcing and negotiating contracts with vendors. This is the heart of the business. We focus a lot of time training agents how to source high quality vendors and getting the best quotes. This often entails networking with existing property management groups in our network, posting in Facebook groups, and connecting with other hosts in the area. Our team collects business information, identification, and other important information to make sure they are qualified to work with us. You will be presented with several quotes before moving forward with any vendor on your property. This includes cleaners, handyman, runners, and whoever else that joins your property team."
    },
    {
        question: "What If We Have Our Own Vendors?",
        answer: "Absolutely, we respect that you may have established relationships with your own vendors. While we offer comprehensive maintenance and cleaning services through our network of trusted partners, we are more than willing to coordinate with your preferred vendors to ensure your property remains in top-notch condition. We aim to offer a flexible service that can adapt to your specific needs and requirements."
    },
    {
        question: "How Are Payouts Organized?",
        answer: "You will receive your payouts directly from Airbnb, just as you always have. When it comes to payouts, transparency and security are our top priorities. This means that we do not handle your money at any point. Our role is to streamline the management of your property, not to interfere with your earnings. This setup ensures that you have complete visibility over your financial transactions, giving you peace of mind knowing that your payouts are processed securely and directly to you by Airbnb. Our system is designed to keep you in full control of your finances, ensuring a transparent and trustworthy process."
    },
    {
        question: "How Do You Manage Properties Across The Country?",
        answer: "Our nationwide property management is made possible through strategic partnerships with trusted contractors and property managers in each location. They assist us in providing comprehensive services ranging from scheduled maintenance to cleaning, thereby ensuring your property, regardless of its location, receives the same high standard of care. Our robust systems and procedures are adaptable and effective across the country, enabling us to maintain consistency and quality in our services."
    },
    {
        question: "Can I Use My Own Contractors And Cleaners?",
        answer: "Absolutely! If you have your own contractors and cleaners that you prefer to work with, we're more than happy to incorporate them into our system. We will coordinate with them for scheduled maintenance and cleaning services, alerting them when their services are required. Our goal is to ensure that you're completely comfortable with all aspects of how your property is managed."
    },
    {
        question: "Are There Any Contracts?",
        answer: "Yes, we do have contracts but they are designed with your flexibility in mind. We offer a month-to-month contract system, which means you're not locked into a long-term commitment. If you decide to discontinue our services, all we require is a 30-day notice. This approach ensures you have the flexibility to adapt your property management strategy as your business needs change."
    },
    {
        question: "Can I Continue Hosting On My Airbnb Account?",
        answer: "Absolutely! You can continue hosting on your Airbnb account with ease. All we ask is that you add us as a co-host on your account. This simple step will allow us to seamlessly sync your property with our property management software, ensuring a smooth management process without interrupting your hosting activities. By partnering with us, you maintain full hosting privileges while benefiting from our comprehensive property management services."
    },
    {
        question: "Will I Have Access To The Airbnb Account?",
        answer: "Yes, you will definitely have access to the Airbnb account we create for your property. We believe in maintaining transparency with our clients, and sharing account access allows you to keep track of bookings, guest interactions, and any other relevant activities. This is part of our commitment to providing a service that not only manages your property effectively but also keeps you fully informed and involved."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
             {/* Background Ambience */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10 max-w-4xl">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-gold text-sm uppercase tracking-widest font-semibold block mb-4">Common Questions</span>
                    <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
                        Everything You Need <br />
                        <span className="text-white/40">To Know.</span>
                    </h2>
                </div>

                {/* FAQ List */}
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="bg-white/5 border border-white/10 rounded-xl overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                            >
                                <span className={`text-lg font-medium text-white transition-colors ${openIndex === index ? 'text-gold' : ''}`}>
                                    {faq.question}
                                </span>
                                <ChevronDown 
                                    className={`w-5 h-5 text-gold/60 transition-transform duration-300 ${openIndex === index ? "rotate-180" : ""}`} 
                                />
                            </button>
                            
                            <AnimatePresence initial={false}>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="px-6 pb-6 text-white/60 text-sm leading-relaxed border-t border-white/5 pt-4">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
