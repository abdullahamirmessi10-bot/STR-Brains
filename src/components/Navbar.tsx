"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    // Close menu on ESC key press
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && mobileMenuOpen) {
                setMobileMenuOpen(false);
            }
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [mobileMenuOpen]);

    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Services", href: "#services" },
        { name: "Testimonials", href: "#testimonials" },
        { name: "Pricing", href: "#pricing" },
        { name: "FAQ", href: "#faq" },
        { name: "Contact", href: "#contact" },
    ];

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        e.stopPropagation();

        // Close mobile menu first
        setMobileMenuOpen(false);

        // Function to scroll to element
        const scrollToElement = () => {
            const element = document.querySelector(href);
            if (element) {
                // Responsive offset based on screen size
                const isMobile = window.innerWidth < 1024;
                const offset = isMobile ? 70 : 100; // Account for fixed navbar height
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;

                window.scrollTo({
                    top: Math.max(0, offsetPosition),
                    behavior: "smooth"
                });
                return true;
            }
            return false;
        };

        // Try scrolling immediately
        if (!scrollToElement()) {
            // If element not found, wait a bit and try again (for lazy-loaded content)
            setTimeout(() => {
                if (!scrollToElement()) {
                    // Fallback: use native browser behavior
                    window.location.href = href;
                }
            }, 100);
        }
    };

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ease-in-out border-b border-transparent overflow-visible",
                scrolled
                    ? "bg-black/80 backdrop-blur-md border-white/5 py-2 md:py-3"
                    : "bg-transparent py-3 md:py-5"
            )}
            style={{ pointerEvents: 'auto' }}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 flex justify-between items-center h-full overflow-visible relative" style={{ pointerEvents: 'auto' }}>

                {/* Logo */}
                <a href="/" className="flex items-center cursor-pointer flex-shrink-0 overflow-visible -ml-4 sm:-ml-6 md:-ml-8">
                    <div className="relative h-10 sm:h-12 w-[280px] sm:w-[320px] md:w-[350px] overflow-visible">
                        <Image
                            src="/logo.png"
                            alt="STR Brains Logo"
                            fill
                            priority
                            className="object-contain object-left mt-2"
                            style={{ transform: "scale(4.5)", transformOrigin: "left center" }}
                            sizes="(max-width: 640px) 280px, (max-width: 768px) 320px, 350px"
                        />
                    </div>
                </a>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center space-x-6 xl:space-x-8 relative z-[70]">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => handleLinkClick(e, link.href)}
                            className="text-white/80 hover:text-gold transition-colors text-xs xl:text-sm uppercase tracking-widest font-medium cursor-pointer relative z-[70] pointer-events-auto whitespace-nowrap"
                            style={{ pointerEvents: 'auto' }}
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        onClick={(e) => handleLinkClick(e, "#contact")}
                        className="px-4 xl:px-6 py-2 bg-gold hover:bg-gold-light text-black font-semibold text-xs xl:text-sm rounded-sm transition-all shadow-[0_0_15px_rgba(207,174,125,0.3)] hover:shadow-[0_0_25px_rgba(207,174,125,0.5)] cursor-pointer relative z-[70] pointer-events-auto whitespace-nowrap"
                        style={{ pointerEvents: 'auto' }}
                    >
                        Get a Free Estimate
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    className="lg:hidden text-white hover:text-gold active:text-gold cursor-pointer z-[80] relative p-2 -mr-2 flex items-center justify-center touch-manipulation min-w-[44px] min-h-[44px]"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setMobileMenuOpen(!mobileMenuOpen);
                    }}
                    onTouchStart={(e) => {
                        e.stopPropagation();
                    }}
                    onMouseDown={(e) => {
                        e.stopPropagation();
                    }}
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileMenuOpen}
                    style={{
                        pointerEvents: 'auto',
                        WebkitTapHighlightColor: 'transparent',
                        position: 'relative',
                        zIndex: 80
                    }}
                >
                    <Menu size={24} className="sm:w-7 sm:h-7 pointer-events-none" />
                </button>
            </div>

            {/* Mobile Menu Overlay - Rendered via Portal */}
            {mounted && createPortal(
                <AnimatePresence mode="wait">
                    {mobileMenuOpen && (
                        <>
                            {/* Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="fixed inset-0 bg-black/90 backdrop-blur-sm lg:hidden"
                                style={{ zIndex: 99998, position: 'fixed' }}
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setMobileMenuOpen(false);
                                }}
                                onTouchStart={(e) => {
                                    e.preventDefault();
                                    setMobileMenuOpen(false);
                                }}
                            />

                            {/* Menu Panel */}
                            <motion.div
                                initial={{ opacity: 0, x: "100%" }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: "100%" }}
                                transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
                                className="fixed inset-y-0 right-0 w-full max-w-xs sm:max-w-sm bg-black flex flex-col items-center justify-center space-y-6 sm:space-y-8 lg:hidden shadow-2xl overflow-y-auto"
                                style={{ zIndex: 99999, position: 'fixed' }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    type="button"
                                    className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/60 hover:text-white active:text-white cursor-pointer p-2 touch-manipulation"
                                    style={{ zIndex: 100000 }}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setMobileMenuOpen(false);
                                    }}
                                    aria-label="Close menu"
                                >
                                    <X size={28} className="sm:w-8 sm:h-8" />
                                </button>

                                <div className="flex flex-col items-center space-y-6 sm:space-y-8 w-full px-6 py-20 relative" style={{ zIndex: 100000 }}>
                                    {navLinks.map((link, index) => (
                                        <motion.a
                                            key={link.name}
                                            href={link.href}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                handleLinkClick(e, link.href);
                                            }}
                                            onTouchStart={(e) => {
                                                e.stopPropagation();
                                            }}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="text-xl sm:text-2xl font-serif font-bold text-white hover:text-gold active:text-gold transition-colors cursor-pointer pointer-events-auto text-center w-full py-2 touch-manipulation"
                                            style={{ pointerEvents: 'auto', WebkitTapHighlightColor: 'transparent', zIndex: 100000 }}
                                        >
                                            {link.name}
                                        </motion.a>
                                    ))}

                                    <motion.a
                                        href="#contact"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            handleLinkClick(e, "#contact");
                                        }}
                                        onTouchStart={(e) => {
                                            e.stopPropagation();
                                        }}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: navLinks.length * 0.1 }}
                                        className="mt-2 sm:mt-4 px-6 sm:px-8 py-3 sm:py-4 bg-gold hover:bg-gold-light active:bg-gold-light text-black font-bold uppercase tracking-wider rounded-sm cursor-pointer inline-block pointer-events-auto text-sm sm:text-base touch-manipulation"
                                        style={{ pointerEvents: 'auto', WebkitTapHighlightColor: 'transparent', zIndex: 100000 }}
                                    >
                                        Get a Free Estimate
                                    </motion.a>
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </nav>
    );
}

