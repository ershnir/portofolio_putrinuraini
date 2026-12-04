"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import CerfiImage1 from '../../public/assets/certificate/Certi-1.png'

function AchievementCard({
    title,
    description,
    techStack,
    eventDate,
    image,
    icon
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full">
            <div className="border-4 border-[#BD114A] rounded-4xl p-8 md:p-12 bg-white shadow-lg hover:shadow-xl transition-shadow">
                {/* Header dengan Icon */}
                <div className="flex items-start gap-4 mb-2 md:mb-8">
                    {icon && (
                        <div className="text-5xl md:text-7xl flex-shrink-0">
                            {icon}
                        </div>
                    )}
                    <h3 className="text-3xl md:text-5xl font-bold text-[#BD114A]">
                        {title}
                    </h3>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    <div className="space-y-4 md:space-y-6">
                        {/* Description */}
                        {description && (
                            <div>
                                <h4 className="text-[#BD114A] font-bold text-base mb-3 px-16 py-2 border-2 border-dashed rounded-3xl border-[#BD114A] inline-block">
                                    Description
                                </h4>
                                <p className="text-[#BD114A] leading-relaxed text-base md:text-lg">
                                    {description}
                                </p>
                            </div>
                        )}

                        {/* Tech Stack */}
                        {techStack && (
                            <div>
                                <div className="inline-block bg-[#BD114A] text-white px-16 py-2 rounded-3xl font-bold text-base mb-3">
                                    Tech Stack
                                </div>
                                <p className="text-[#BD114A] text-base md:text-base">
                                    {techStack}
                                </p>
                            </div>
                        )}

                        {eventDate && (
                            <div>
                                <h4 className="text-[#BD114A] font-bold text-base mb-3 px-16 py-2 border-2 border-dashed rounded-3xl border-[#BD114A] inline-block">
                                    Event Date
                                </h4>
                                <p className="text-[#BD114A] font-semibold text-base md:text-base">
                                    {eventDate}
                                </p>
                            </div>
                        )}

                            <div>
                                <div className="inline-block bg-[#BD114A] text-white px-16 py-2 rounded-3xl font-bold text-base mb-3">
                                    Link Documentation
                                </div>
                                <p className="text-[#BD114A] text-base md:text-base">
                                    27 September 2024
                                </p>
                            </div>
                    </div>

                    {/* Right Side - Image */}
                    {image && (
                        <div className="flex flex-col gap-2 items-start justify-center">
                            <div>
                                <div className="inline-block bg-[#BD114A] text-white px-16 py-2 rounded-3xl font-bold text-base mb-3">
                                    Certificate
                                </div>
                            </div>
                            <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden">
                                <Image
                                    src={image}
                                    alt={title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

const certificates = [
    {
        id: 1,
        title: "GENETIC 2025 UI/UX Design Competition",
        description: "Berpartisipasi sebagai peserta lomba UI/UX tingkat nasional yang diselenggarakan oleh Universitas Semarang, merancang aplikasi penjadwalan dan to-do list untuk siswa.",
        techStack: "Figma, Wireframing, Prototyping.",
        eventDate: "1 Juni 2025",
        image: CerfiImage1,
        icon: "👨‍💻",
    },
];

export default function AchievmentsSection() {
    const [selectedCert, setSelectedCert] = useState(null);

    if (typeof window !== "undefined") {
        document.body.style.overflow = selectedCert ? "hidden" : "unset";
    }

    return (
        <section className="relative py-20 px-6 md:px-12 min-h-screen bg-white overflow-hidden">
            {/* Grid Background Tambahan */}
            <div
                className="absolute inset-0 pointer-events-none opacity-5"
                style={{
                    backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                }}
            />

            <div className="relative z-10 container mx-auto">
                <h2 className="relative z-10 font-bold text-center text-6xl md:text-8xl text-[#BD114A] mb-12"
                    style={{
                        WebkitTextStroke: "6px white",
                        filter: "drop-shadow(0px 0px 10px rgba(218, 52, 109, 0.7))",
                        paintOrder: "stroke fill"
                    }}>
                    My Certificates
                </h2>

                {/* Grid Container */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {certificates.map((cert) => (
                        <div
                            key={cert.id}
                            onClick={() => setSelectedCert(cert)}
                            className="group relative w-full aspect-[4/3] rounded-xl overflow-hidden cursor-pointer bg-white shadow-lg border border-gray-200"
                        >
                            <div className="relative w-full h-full">
                                <Image
                                    src={cert.image}
                                    alt={cert.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-fill"
                                />
                            </div>

                            {/* Hover Overlay Gelap */}
                            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 backdrop-blur-sm">
                                <svg
                                    width="56"
                                    height="56"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    className="text-[#BD114A] mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                                >
                                    <rect x="3" y="5" width="18" height="14" rx="2" />
                                    <circle cx="8.5" cy="10.5" r="2.5" />
                                    <path d="M4 17c1.5-2 3.5-2.5 9-2.5" />
                                    <line x1="14" y1="10" x2="19" y2="10" />
                                    <line x1="14" y1="14" x2="19" y2="14" />
                                </svg>

                                <h3 className="text-white text-2xl text-center font-bold tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                                    {cert.title}
                                </h3>
                                <p className="text-[#BD114A] text-lg mt-2 font-semibold tracking-wider transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100"
                                    style={{
                                        WebkitTextStroke: "4px white",
                                        paintOrder: "stroke fill"
                                    }}>
                                    Quick View
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal / Quick View Overlay */}
            <AnimatePresence>
                {selectedCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md"
                        onClick={() => setSelectedCert(null)}
                    >
                        {/* Modal Content */}
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()} // Mencegah modal tertutup saat card di-klik
                            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl hide-scrollbar"
                        >
                            {/* Tombol Close */}
                            <button
                                onClick={() => setSelectedCert(null)}
                                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#BD114A] hover:bg-gray-100 shadow-md transition-colors"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>

                            {/* Memanggil Komponen Card */}
                            <AchievementCard
                                title={selectedCert.title}
                                description={selectedCert.description}
                                techStack={selectedCert.techStack}
                                eventDate={selectedCert.eventDate}
                                image={selectedCert.image}
                                icon={selectedCert.icon}
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}