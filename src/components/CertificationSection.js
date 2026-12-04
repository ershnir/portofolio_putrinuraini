"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import CerfiImage1 from '../../public/assets/certificate/Certi-1.png'
import CerfiImage2 from '../../public/assets/certificate/Certi-2.jpg'
import CerfiImage3 from '../../public/assets/certificate/Certi-3.jpg'
import CerfiImage4 from '../../public/assets/certificate/certi-4.jpg'
import CerfiImage5 from '../../public/assets/certificate/Certi-5.jpg'
import IconRepo from '../../public/assets/certificate/certified-svgrepo.png'

const certifications = [
    {
        id: 1,
        title: "Genectic 2025",
        subtitle: "UI/UX Design Competition",
        description: "Berpartisipasi sebagai peserta lomba UI/UX tingkat nasional yang diselenggarakan oleh Universitas Semarang, merancang aplikasi penjadwalan dan to-do list untuk siswa.",
        techStack: ["Figma", "Wireframing", "Prototyping"],
        eventDate: "1 Juni 2025",
        linkFigma: "https://drive.google.com/file/d/1tJd2TeClg6Fffff5qf5qp2wPMKf68Xiu/view?usp=drive_link",
        icon: IconRepo,
        image: CerfiImage1,
    },
    {
        id: 2,
        title: "PT ITHO Indostock – SES PLUS",
        subtitle: "Program Kelas Industri & Penghargaan Tim Tersistematis",
        description: "Mengikuti program kelas industri SES PLUS yang diselenggarakan oleh PT ITHO Indostock bekerja sama dengan SMKN 1 Cibinong. Mengembangkan fitur peminjaman barang dan meraih penghargaan sebagai Tim Tersistematis.",
        techStack: ["Figma", "UI/UX Design", "Prototyping", "User Flow"],
        eventDate: "5 Mei – 8 Agustus 2025",
        linkFigma: "https://drive.google.com/file/d/1lXeQqIwmvG_kokmFxHHsZtINMHbVKInN/view?usp=drive_link",
        icon: IconRepo,
        image: CerfiImage2,
    },
    {
        id: 3,
        title: "PT ITHO Indostock – Program Kelas Industri",
        subtitle: "Partisipasi Aktif (Pemasaran & Branding)",
        description: "Mengikuti program kelas industri PT ITHO Indostock bekerja sama dengan SMKN 1 Cibinong. Berpartisipasi aktif dalam kegiatan pemasaran, pembuatan materi publikasi, serta penerapan strategi branding.",
        techStack: ["Branding Strategy", "Publikasi", "Marketing"],
        eventDate: "22 Agustus – 18 November 2025",
        linkFigma: "https://drive.google.com/file/d/1ElIRIqXdQAWflDbW8-rVTITQ7gkWd3F2/view?usp=drive_link",
        icon: IconRepo,
        image: CerfiImage3,
    },
    {
        id: 4,
        title: "ITCC 2025",
        subtitle: "UI/UX Design Competition (Nasional)",
        description: "Berpartisipasi sebagai peserta lomba UI/UX tingkat nasional yang diselenggarakan oleh Universitas Udayana, merancang aplikasi sederhana untuk menyimpan file (gambar dan dokumen).",
        techStack: ["Figma", "Wireframing", "Prototyping"],
        eventDate: "31 Okt – 1 Nov 2025",
        linkFigma: "https://drive.google.com/file/d/10ijC-yk2x4X2T6Wx_nfzZQtzXLNVWBMu/view?usp=drive_link",
        icon: IconRepo,
        image: CerfiImage4,
    },
    {
        id: 5,
        title: "IT-CAS Competition",
        subtitle: "UI/UX Web Design Competition",
        description: "Berpartisipasi sebagai peserta lomba UI/UX web design yang diselenggarakan oleh STMIK Amikom Surakarta, merancang antarmuka web dengan fokus pada usability dan pengalaman pengguna.",
        techStack: ["Figma", "Wireframing", "Prototyping"],
        eventDate: "29-Nov-25",
        linkFigma: "https://drive.google.com/file/d/1lGMrKjtPz3j-74ZEt6R3UvxGsZmkTVn/view?usp=drive_link",
        icon: IconRepo,
        image: CerfiImage5,
    }
];

function CertificateCard({ title, subtitle, description, techStack, eventDate, image, icon, linkDoc, linkFigma }) {
    return (
        <div id="certification" className="w-full bg-white border-[6px] border-[#BD114A] rounded-[40px] p-6 md:p-10 shadow-2xl flex flex-col lg:flex-row gap-8 items-center lg:items-start relative z-20">
            {/* Sisi Kiri: Teks */}
            <div className="space-y-4">
                <div className="flex items-center gap-4">
                    <Image src={icon} alt="Icon Repo"/>
                    {/* <span className="text-5xl md:text-6xl">{icon}</span> */}
                    <div>
                        <h3 className="text-3xl md:text-4xl font-black text-[#BD114A] uppercase leading-none tracking-tighter">
                            {title}
                        </h3>
                        <p className="text-xl md:text-2xl font-bold text-[#BD114A] opacity-90">
                            {subtitle}
                        </p>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row space-y-6 md:space-x-6">
                    <div className="w-full md:w-1/2 flex flex-col gap-4">
                        <div>
                            <span className="inline-block border-2 border-dashed border-[#BD114A] text-[#BD114A] px-6 py-2 rounded-2xl font-bold text-base md:text-lg mb-2">Description</span>
                            <p className="text-[#BD114A] font-medium leading-relaxed text-base md:text-xl">
                                {description}
                            </p>
                        </div>
                        <div>
                            <span className="inline-block bg-[#BD114A] text-white px-6 py-2 rounded-2xl font-bold text-base md:text-lg mb-2 shadow-sm">Tech Stack</span>
                            <p className="text-[#BD114A] font-medium text-base md:text-xl">
                                {techStack.join(", ")}
                            </p>
                        </div>
                        <div>
                            <span className="inline-block border-2 border-dashed border-[#BD114A] text-[#BD114A] px-6 py-2 rounded-2xl font-bold text-base md:text-lg mb-2">Event Date</span>
                            <p className="text-[#BD114A] font-bold text-base md:text-xl">{eventDate}</p>
                        </div>
                        <div>
                            <Link href={linkFigma} className="inline-block bg-[#BD114A] text-white px-6 py-2 rounded-2xl font-bold text-base md:text-lg mb-2 shadow-sm">
                                Link Documentation
                            </Link>
                            <p className="text-[#BD114A] font-bold text-base">{linkDoc}</p>
                        </div>
                    </div>

                    <div className="w-full md:w-1/2 flex flex-col space-y-4">
                        <div>
                            <span className="bg-[#BD114A] text-white px-10 py-2 rounded-2xl font-bold text-base md:text-lg w-full shadow-md uppercase tracking-widest">
                                Certificate
                            </span>
                        </div>
                        <div className="rounded-[24px] overflow-hidden border-4 border-[#BD114A]/10 shadow-xl bg-gray-50 transform transition-transform hover:scale-[1.02] duration-300">
                            <Image
                                src={image}
                                alt="Certification Document"
                                className="w-full h-auto object-contain max-h-[350px]"
                            />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

function StackCard({ cert, style }) {
    return (
        <div
            className="absolute inset-x-0 w-full transition-all duration-300 ease-out"
            style={{ ...style, willChange: "transform" }}
        >
            <div className="mx-auto">
                <CertificateCard
                    title={cert.title}
                    description={cert.description}
                    techStack={cert.techStack}
                    eventDate={cert.eventDate}
                    image={cert.image}
                    icon={cert.icon}
                    linkDoc={cert.linkDoc}
                    linkFigma={cert.linkFigma}
                />
            </div>
        </div>
    );
}

export default function CertificationSection() {
    const sectionRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    const CARD_COUNT = certifications.length;
    const STEP = 1 / CARD_COUNT;

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const handleScroll = () => {
            const rect = section.getBoundingClientRect();
            const sectionHeight = section.offsetHeight;
            const windowHeight = window.innerHeight;
            const total = sectionHeight - windowHeight;
            const scrolled = -rect.top;
            const progress = Math.max(0, Math.min(1, scrolled / total));
            setScrollProgress(progress);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const getStackOffset = (index) => -index * 120;

    const getCardStyle = (index) => {
        const cardStart = index / CARD_COUNT;
        const cardEnd = (index + 1) / CARD_COUNT;
        const STEP = 1 / CARD_COUNT;

        // FASE 1: Kapan kartu mulai "keluar" (setelah 80% durasi scrollnya)
        const exitStart = cardStart + (STEP * 0.8);

        // Jika scroll belum sampai ke jatah kartu ini, kartu ada di tumpukan bawah (hidden/stack)
        if (scrollProgress < cardStart) {
            const distance = index - Math.floor(scrollProgress * CARD_COUNT);
            return {
                transform: `translateY(${distance * 20}px) scale(${1 - distance * 0.02})`,
                opacity: distance < 3 ? 1 : 0, // Hanya tampilkan 3 kartu teratas di tumpukan
                zIndex: CARD_COUNT - index,
                transition: "all 0.4s ease-out",
            };
        }
        // FASE 2: Kartu sedang aktif & DIAM (User lagi baca)
        else if (scrollProgress >= cardStart && scrollProgress < exitStart) {
            return {
                transform: `translateY(0) scale(1)`,
                opacity: 1,
                zIndex: 100, // Selalu paling atas saat aktif
                transition: "transform 0.3s ease-out",
                pointerEvents: "auto",
            };
        }
        // FASE 3: Kartu mulai MENGHILANG (Scroll ke bawah)
        else if (scrollProgress >= exitStart && scrollProgress < cardEnd) {
            const localExitP = (scrollProgress - exitStart) / (cardEnd - exitStart);
            return {
                transform: `translateY(${localExitP * 100}%) scale(${1 - localExitP * 0.1})`,
                opacity: 1 - localExitP,
                zIndex: 50,
                pointerEvents: "none",
            };
        }
        // Sudah lewat
        else {
            return { transform: `translateY(100%)`, opacity: 0, pointerEvents: "none" };
        }
    };

    const activeIndex = Math.min(CARD_COUNT - 1, Math.floor(scrollProgress * CARD_COUNT));

    const stickyScrollHeight = `calc(380vh + 80px)`;

    return (
        <section className="relative bg-white py-20 px-6">
            <div className="absolute inset-0 pointer-events-none opacity-5"
                style={{
                    backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                }}
            />


            <div className="container mx-auto">
                <div className="text-center mb-20">
                    <h2
                        className="relative z-10 font-bold text-center text-6xl md:text-8xl text-[#BD114A]"
                        style={{
                            WebkitTextStroke: "6px white",
                            filter: "drop-shadow(0px 0px 10px rgba(218, 52, 109, 0.7))",
                            paintOrder: "stroke fill"
                        }}>
                        Certification
                    </h2>
                </div>

                <div className="flex flex-col items-center">
                    {certifications.map((cert, index) => (
                        <div
                            key={cert.id}
                            className="sticky top-24 w-full flex justify-center mb-20"
                            style={{
                                paddingTop: `${index * 20}px`,
                                zIndex: index + 1
                            }}
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, margin: "-10%" }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                                className="w-full flex justify-center"
                            >
                                <CertificateCard {...cert} />
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="h-[30vh]"></div>
        </section>
    );
}