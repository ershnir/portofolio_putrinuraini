"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const educationData = [
    {
        role: "SMP",
        company: "MTSN 3 Bogor",
        duration: "2020-2023",
    },
    {
        role: "SMK",
        company: "SMKN 1 Cibinong",
        duration: "2023-Sekarang",
    },
];

const trainingData = [
    {
        role: "Programming",
        company: "IDN Mengajar",
        duration: "01/11/2023",
    },
    {
        role: "Red Hat System Administration",
        company: "Red Hat",
        duration: "Desember 2024",
    },
    {
        role: "Front End dan Back End",
        company: "DBS Foundation",
        duration: "6 Januari - 28 April 2025",
    },
    {
        role: "UI/UX Design, Front End dan Back End",
        company: "ITHO Ses Plus",
        duration: "Mei-November 2025",
    },
    {
        role: "MikroTik ROS ",
        company: "ID-Networks",
        duration: "29/09/2025",
    },
    {
        role: "Digital Marketing",
        company: "Digiup 2025",
        duration: "Desember 2025",
    },
    {
        role: "DSF 48.0 UI/UX",
        company: "Dibimbing",
        duration: "9-11 Februari 2026",
    },
];

export default function EducationTrainingSection() {
    const [activeTab, setActiveTab] = useState("education");

    const currentData = activeTab === "education" ? educationData : trainingData;

    return (
        <section id="education" className="relative flex flex-col items-center justify-start min-h-screen w-full overflow-hidden bg-white py-24 px-6 md:px-8">
            <div className="absolute inset-0 pointer-events-none z-0 opacity-15"
                style={{
                    backgroundImage: `
                        linear-gradient(#BFC3CA 1px, transparent 1px),
                        linear-gradient(90deg, #BFC3CA 1px, transparent 1px)
                    `,
                    backgroundSize: '70px 70px',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)',
                    maskImage: 'linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)',
                }}
            />

        <div className="absolute left-[-20%] md:left-[-17%] top-[20%] md:top-[20%] w-[450px] md:w-[1000px] opacity-100 blur-0 z-10 pointer-events-none"
            style={{ transform: "translateY(-10%)" }}>
            <svg width="100%" height="auto" viewBox="0 0 1176 845" fill="none" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" className="w-full h-auto">
                <g opacity="0.27" filter="url(#filter0_f_93_2_left)">
                    <path d="M234.323 140.291C346.035 5.2597 572.823 263.291 793.323 140.291C1013.82 17.291 1298.32 200.791 793.323 551.291C288.323 901.79 470.323 695.293 234.323 551.291C-1.67694 407.29 122.611 275.323 234.323 140.291Z" fill="#BD114A" fillOpacity="0.8"/>
                </g>
                <defs>
                    <filter id="filter0_f_93_2_left" x="0" y="0" width="1175.15" height="844.219" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
                        <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur_93_2"/>
                    </filter>
                </defs>
            </svg>
        </div>

        <div className="absolute right-[-30%] md:right-[-20%] bottom-[10%] md:bottom-[5%] w-[450px] md:w-[1100px]   opacity-100 blur-0 z-10 pointer-events-none">
            <svg width="100%" height="auto" viewBox="0 0 1176 845" fill="none" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" className="w-full h-auto">
                <g opacity="0.27" filter="url(#filter0_f_93_2_right)">
                    <path d="M234.323 140.291C346.035 5.2597 572.823 263.291 793.323 140.291C1013.82 17.291 1298.32 200.791 793.323 551.291C288.323 901.79 470.323 695.293 234.323 551.291C-1.67694 407.29 122.611 275.323 234.323 140.291Z" fill="#BD114A" fillOpacity="0.8"/>
                </g>
                <defs>
                    <filter id="filter0_f_93_2_right" x="0" y="0" width="1175.15" height="844.219" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
                        <feGaussianBlur stdDeviation="50" result="effect1_foregroundBlur_93_2"/>
                    </filter>
                </defs>
            </svg>
        </div>

            <h2 className="relative z-10 font-bold text-center text-6xl md:text-8xl text-[#BD114A] mb-12 select-none"
                style={{
                    WebkitTextStroke: "6px white",
                    filter: "drop-shadow(0px 0px 10px rgba(218, 52, 109, 0.7))",
                    paintOrder: "stroke fill",
                }}
            >
                Education & Training
            </h2>

            <div className="relative z-20 flex gap-4 p-2 bg-gray-100 rounded-full mb-16 md:mb-24 shadow-inner">
                {["education", "training"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`relative px-8 py-3 rounded-full text-lg font-semibold transition-colors duration-300 z-10 ${
                            activeTab === tab ? "text-white" : "text-gray-600 hover:text-gray-900"
                        }`}
                    >
                        <span className="relative z-20 capitalize">{tab}</span>

                        {activeTab === tab && (
                            <motion.div
                                layoutId="activeTab"
                                className="absolute inset-0 bg-[#BD114A] rounded-full shadow-md z-0"
                                transition={{
                                    type: "spring",
                                    stiffness: 400,
                                    damping: 30,
                                }}
                            />
                        )}
                    </button>
                ))}
            </div>

            <div className="relative w-full max-w-7xl z-10 flex flex-col items-center">
                {/* Garis Vertikal Tengah */}
                <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-1 bg-[#BD114A] rounded-full" />

                {currentData.map((exp, index) => {
                    const isEven = index % 2 === 0;

                    return (
                        <div
                            key={`${activeTab}-${index}`}
                            className={`relative flex items-start w-full mb-16 md:mb-20 ${isEven ? "md:justify-start" : "md:justify-end"
                                }`}
                        >
                            {/* --- TITIK DOT & GLOW --- */}
                            <div className="absolute left-2 md:left-1/2 md:-translate-x-1/2 top-0 w-10 h-10 z-20 flex items-center justify-center">
                                {/* Dot Utama */}
                                <div className="w-10 h-10 bg-[#BD114A] rounded-full border-4 border-white shadow-md" />
                                {/* Efek Glow Kuning */}
                                <div className="absolute inset-[-2px] rounded-full bg-[#fbbe2488] blur-lg opacity-40" />
                            </div>

                            <div
                                className={`
                                relative w-full 
                                pl-20 md:pl-0 
                                ${isEven ? "md:w-[calc(50%-50px)] md:text-right" : "md:w-[calc(50%-50px)]"}
                            `}
                            >
                                <h3 className="font-extrabold text-2xl md:text-4xl text-[#BD114A] tracking-tight leading-tight"
                                    style={{
                                        WebkitTextStroke: "1px white",
                                        filter: "drop-shadow(0 2px 0 rgba(251, 191, 36, 0.4))",
                                        paintOrder: "stroke fill",
                                    }}
                                >
                                    {exp.role}
                                </h3>

                                <p className="font-bold text-lg md:text-xl text-gray-800 mt-1">
                                    {exp.company}
                                </p>

                                <p className="font-medium text-sm md:text-base text-gray-500 mt-0.5">
                                    {exp.duration}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}