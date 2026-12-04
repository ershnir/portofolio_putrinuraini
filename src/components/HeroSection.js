"use client";

import { motion } from "framer-motion";
import ProfileCard from '../../public/assets/hero/ProfileCard.png';
import TextPorto from '../../public/assets/hero/TextPorto.png';
import { FaBootstrap, FaHtml5 } from "react-icons/fa";
import { BsTypescript } from "react-icons/bs";
import Image from "next/image";

export default function HeroSection() {
    return (
        <section id="home" className="relative flex flex-col items-center justify-center py-60 md:py-[420px] w-full overflow-hidden bg-white px-4 md:px-8 min-h-[900px] md:min-h-screen">

            {/* Background Circles - Tetap sesuai permintaan */}
            <div className="absolute left-[-30%] md:left-[-10%] top-[-10%] md:top-[-280px] w-[350px] md:w-[780px] h-[450px] md:h-[940px] rounded-full bg-[#bd114a9c] blur-[80px] md:blur-3xl opacity-60 md:opacity-100"
                style={{ transform: "translateY(-10%)" }} />

            <div className="absolute right-[-20%] top-[-5%] w-[250px] md:w-[580px] h-[250px] md:h-[580px] rounded-full bg-[#bd114a5e] blur-[60px] md:blur-2xl" />
            <div className="absolute right-[-25%] bottom-[-10%] md:bottom-[-20%] w-[350px] md:w-[720px] h-[450px] md:h-[720px] rounded-full bg-[#bd114abe] blur-3xl z-10 opacity-90 md:opacity-100" />

            <motion.div
                className="absolute left-[5%] md:left-[10%] top-28 md:top-48 blur-[1px] md:blur-[2px] opacity-80 md:opacity-100"
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
            >
                <FaBootstrap className="text-6xl md:text-8xl text-[#563D7C] rotate-[-12deg]" />
            </motion.div>

            <motion.div
                className="absolute right-[5%] md:right-[9%] top-28 md:top-48 blur-[1px] md:blur-[2px] opacity-80 md:opacity-100"
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
            >
                <FaHtml5 className="text-6xl md:text-8xl text-[#D75656] rotate-[12deg]" />
            </motion.div>

            <motion.div
                className="absolute left-[8%] bottom-[20%] md:top-[62%] blur-[1px] md:blur-[2px] opacity-80 md:opacity-100"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
            >
                <BsTypescript className="text-6xl md:text-8xl text-blue-500 rotate-[12deg]" />
            </motion.div>

            {/* MAIN CONTENT */}
            <div className="z-20 flex flex-col items-center w-full">
                <div className="flex items-baseline justify-center gap-0 md:gap-1 w-full">
                    <motion.img
                        src={TextPorto.src}
                        alt="Portofolio Text"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="md:-mt-28 w-[380px] md:w-[1020px] object-contain"
                    />
                </div>

                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.4 }}
                    className="mt-4">
                    <h2
                        className="text-[#BD114A] font-black text-3xl md:text-5xl uppercase text-center"
                        style={{
                            WebkitTextStroke: "6px #FFFFFF",
                            filter: "drop-shadow(0 0 20px rgba(255, 230, 0, 0.1))",
                            paintOrder: "stroke fill"
                        }}
                    >
                        Putri Nur'aini
                    </h2>
                </motion.div>
            </div>

            {/* Profile Card */}
            <motion.div
                className="absolute left-10 top-48 md:left-20 md:top-1/2 md:-translate-y-1/2 bg-white p-3 md:p-4 shadow-2xl flex items-center gap-3 w-[95%] max-w-[320px] md:max-w-[420px] border-[3px] md:border-4 border-[#BD114A] z-10 rotate-[-4deg]"
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}>

                <div className="absolute -top-1.5 -left-1.5 w-3 h-3 rounded-full bg-white border-2 border-[#BD114A]" />
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white border-2 border-[#BD114A]" />
                <div className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-white border-2 border-[#BD114A]" />
                <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 rounded-full bg-white border-2 border-[#BD114A]" />
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white border-2 border-[#BD114A]" />
                <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 rounded-full bg-white border-2 border-[#BD114A]" />

                <Image src={ProfileCard.src} alt="Profile Card" width={64} height={64} className="w-16 h-16 md:w-28 md:h-28 overflow-hidden bg-white object-cover rounded-xl md:rounded-2xl flex-shrink-0" />
                <div className="flex flex-col items-start gap-0.5 md:gap-1">
                    <p className="font-bold text-gray-800 text-lg md:text-3xl leading-tight md:leading-7">
                        Welcome to <br className="hidden md:block" />my Porto!
                    </p>
                    <p className="text-gray-500 text-[11px] md:text-[18px] leading-tight">
                        UI/UX Enthusiast | Networking | Sysadmin
                    </p>
                </div>
            </motion.div>

            {/* Color Card */}
            <motion.div
                className="absolute right-16 md:right-40 bottom-24 md:top-2/3 md:-translate-y-1/2 flex flex-col items-center gap-1 z-20 bg-white/80 
                    px-1.5 md:px-2 pt-2 md:pt-3 pb-1.5 md:pb-2 rounded-lg md:rounded-xl border border-[#ff005594] md:border-2 rotate-[7deg]"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}>
                <span className="text-[#BD114A] font-bold text-base md:text-lg tracking-widest">
                    COLOR
                </span>
                <div className="w-12 h-28 md:w-20 md:h-64 rounded-md md:rounded-lg bg-gradient-to-b from-[#FF83AC] via-[#F81560] to-[#86042F]" />
            </motion.div>

            {/* SVG Wave */}
            <div className="absolute -bottom-2 md:-bottom-12 left-0 right-0 z-10 w-full overflow-hidden leading-[0]">
                <svg width="100%" height="auto" viewBox="0 0 1920 180" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[200%] md:w-full min-h-[100px] object-cover">
                    <path d="M118.041 93.5553C102.702 56.745 66.6898 19.4233 0 11.7542V363.5H1920V9.70974C1854.64 13.7999 1803.29 48.0541 1781.29 97.6461C1748.61 70.5494 1705.26 81.2859 1661.24 112.472C1603.89 80.7746 1560.44 86.081 1497.19 112.472C1435.83 21.9799 1278.44 11.7548 1207.09 112.472C1194.41 85.8872 1160.4 76.6852 1120.39 86.9097C1128.39 17.3786 977.673 -52.6636 904.314 57.2561C855.63 51.121 825.389 54.8687 791.608 84.3528C746.926 61.8574 698.242 75.6614 678.902 104.803C624.217 62.3687 573.533 68.5038 519.514 109.404C519.514 73.1051 478.833 33.7382 396.804 60.8349C350.122 -32.2135 169.392 -6.13976 182.063 93.5553C169.392 79.7516 132.046 77.1953 118.041 93.5553Z" fill="#BD114A" />
                    <path d="M118.041 106.555C102.702 69.745 66.6898 32.4232 0 24.7541V747.5H1920V22.7097C1854.64 26.7998 1803.29 61.0541 1781.29 110.646C1748.61 83.5494 1705.26 94.2859 1661.24 125.472C1603.89 93.7746 1560.44 99.081 1497.19 125.472C1435.83 34.9799 1278.44 24.7548 1207.09 125.472C1194.41 98.8872 1160.4 89.6852 1120.39 99.9097C1128.39 30.3786 977.673 -39.6636 904.314 70.2561C855.63 64.121 825.389 67.8687 791.608 97.3528C746.926 74.8574 698.242 88.6614 678.902 117.803C624.217 75.3687 573.533 81.5038 519.514 122.404C519.514 86.1051 478.833 46.7382 396.804 73.8349C350.122 -19.2135 169.392 6.86024 182.063 106.555C169.392 92.7516 132.046 90.1953 118.041 106.555Z" fill="url(#paint0_linear_37_9)" />
                    <defs>
                        <linearGradient id="paint0_linear_37_9" x1="960" y1="13" x2="960" y2="1042.5" gradientUnits="userSpaceOnUse">
                            <stop offset="0.307692" stopColor="white" />
                            <stop offset="1" stopColor="#FFF9F9" stopOpacity="0.14" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>
        </section>
    );
}