"use client";

export default function Partners() {
    return (
        <section className="py-10 bg-[#0a0a0a] border-b border-white/5">
            <div className="container mx-auto px-6">
                <p className="text-center text-white/30 text-xs uppercase tracking-widest mb-8">Trusted by Global Platforms</p>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
                    {[
                        { name: "Airbnb", url: "/images/logos/airbnb.svg", className: "h-10" },
                        { name: "VRBO", url: "/images/logos/Vrbo.svg", className: "h-16" },
                        { name: "Booking.com", url: "/images/logos/booking.svg", className: "h-7" },
                        { name: "Expedia", url: "/images/logos/Expedia.svg", className: "h-22" },
                        { name: "Marriott Homes", url: "/images/logos/Marriott.svg", className: "h-20" },
                    ].map((partner) => (
                        <div key={partner.name} className="relative group">
                            <img
                                src={partner.url}
                                alt={partner.name}
                                className={`w-auto object-contain opacity-80 transition-all duration-300 group-hover:opacity-100 ${partner.className}`}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
