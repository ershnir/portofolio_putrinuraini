'use client';
import Link from 'next/link';
import Photo1 from '../../public/assets/about/AboutMe-Photo.png'
import { Download } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import Image from 'next/image';

export default function AboutMeSection() {
    return (
        <section id="about" className="py-48 px-6 md:px-12 lg:px-20 flex items-center overflow-hidden relative">
            {/* --- BACKGROUND KOTAK-KOTAK --- */}
            <div
                className="absolute inset-0 pointer-events-none top-[50%] z-0 opacity-15"
                style={{
                    backgroundImage: `
                        linear-gradient(#BFC3CA 1px, transparent 1px),
                        linear-gradient(90deg, #BFC3CA 1px, transparent 1px)
                    `,
                    backgroundSize: '70px 70px',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%)',
                    maskImage: 'linear-gradient(to bottom, transparent, black 10%)'
                }}
            />

            <div className="container mx-auto relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-around gap-10 md:gap-4">
                    <div className="flex-1 w-full max-w-7xl items-center">
                        <div className="px-6 md:px-12 pb-12 pt-4 rounded-3xl border-2 flex flex-col gap-4 shadow-sm"
                            style={{
                                borderColor: '#BD114A',
                                backgroundColor: '#FFF8F5',
                                boxShadow: '0 10px 30px -10px rgba(255, 161, 19, 0.4)',
                            }}>
                            <div className="flex justify-between gap-2 overflow-hidden">
                                {[...Array(10)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="min-w-[24px] w-10 h-10 rounded-full border-2 flex-shrink-0"
                                        style={{
                                            borderColor: '#BD114A',
                                            filter: 'drop-shadow(0 4px 6px rgba(255, 161, 19, 0.5))',
                                        }}
                                    />
                                ))}
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-8"
                                style={{ color: '#BD114A' }}>
                                Hi, I'm Putri
                            </h1>

                            <div className="space-y-6"
                                style={{ color: '#BD114A' }}>
                                <p className="leading-relaxed text-lg md:text-2xl font-medium">
                                    Saya seorang
                                    <span className="bg-[#BD114ACC] px-2 py-1 inline-block text-white font-medium rotate-[-4deg] mx-3">
                                        UI/UX Designer
                                    </span>
                                    enthusiast yang <span className='font-bold'>juga mempelajari jaringan</span> (MikroTik, Cisco, FO) dan <span className='font-bold'>server</span> (Ubuntu, DHCP, DNS).
                                    Saya sangat <span className='font-bold'>antusias</span> dalam <span className='font-bold'>mengikuti berbagai proyek</span>, baik dari sekolah & industri.
                                    Saya senang mempelajari hal baru, agar bisa mengasah keterampilan saya.
                                    <span className='font-bold'>Setiap proyek</span> baru adalah <span className='font-bold'>kesempatan</span> bagi saya <span className='font-bold'>untuk berkembang</span>, beradaptasi, dan menemukan solusi kreatif.
                                </p>
                            </div>

                            <div className="flex flex-col md:flex-row gap-4 mt-6">
                                {/* <Link
                                    href="/assets/Putri_Resume.pdf"
                                    target="_blank"
                                    className="group relative inline-flex items-center gap-2 px-4 md:px-8 py-3.5 bg-[#BD114A] text-white font-bold rounded-2xl overflow-hidden transition-all duration-300 hover:bg-[#a80f42] hover:-translate-y-1 hover:shadow-[0_10px_20px_rgba(189,17,74,0.3)] active:scale-95"
                                >
                                    <div className="absolute inset-0 -translate-x-[150%] skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent w-full group-hover:translate-x-[150%] transition-transform duration-1000 ease-in-out" />

                                    <Download className="w-5 h-5 relative z-10" />
                                    <span className="relative z-10">Download My CV</span>
                                </Link> */}

                                <Link
                                    href="https://www.linkedin.com/in/putri-nur-aini-id" // Ganti dengan link linkedin kamu
                                    target="_blank"
                                    className="group inline-flex items-center gap-2 px-4 md:px-8 py-3.5 border-2 border-dashed border-[#BD114A] text-[#BD114A] font-bold rounded-2xl transition-all duration-300 hover:bg-[#BD114A]/5 hover:border-solid hover:-translate-y-1 active:scale-95"
                                >
                                    <FaLinkedin className="w-5 h-5 fill-[#BD114A] stroke-none" />
                                    <span>My Linkedin</span>
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="w-full max-w-md lg:max-w-xl flex items-center justify-center relative">
                        <Image
                            src={Photo1.src}
                            alt="Putri Profile"
                            width={500}
                            height={500}
                            className="w-full h-auto object-cover relative z-10"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}