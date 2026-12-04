"use client";
import { Link2 } from "lucide-react";
import { useState } from "react";
import Web1 from '../../public/assets/project/web-1.png'
import Web2 from '../../public/assets/project/pemira.png'
import Web3 from '../../public/assets/project/Home.png'
import Web4 from '../../public/assets/project/CCTV-OUTDOOR  PINTAR.png'
import Web5 from '../../public/assets/project/sosial media.png'
import Web6 from '../../public/assets/project/nevtik.png'
import Web7 from '../../public/assets/project/florasurge.png'
import Image from "next/image";
import Link from "next/link";

const projects = [
    {
        id: 1,
        category: "UI/UX Design",
        title: "Sesplus Website – Borrowing Management System",
        description: "Mendesain antarmuka untuk siswa & manajemen, meliputi kelola barang, catatan peminjaman, serta sistem cari dan pesan barang.",
        tags: ["Figma", "User Flow", "Prototyping", "Mockup"],
        linkHref: "https://www.figma.com/design/KdF2QzcqvH86wckO6fdaXQ/Web-SES-PLUS?node-id=0-1&t=bmYqr1r2TvYFyMhh-1",
        image: Web1
    },
    {
        id: 2,
        category: "UI/UX Design",
        title: "Website Pemira (Pemilihan OSIS 2024/2025)",
        description: "Desain voting untuk pemilihan ketua OSIS dan admin dashboard.",
        tags: ["Figma", "User Flow", "Wireframing"],
        linkHref: "https://www.figma.com/design/4cshsAaEcKgzpary7ZN28n/web-voting?node-id=0-1",
        image: Web2 
    },
    {
        id: 3,
        category: "UI/UX Design",
        title: "Company Profile Pangrango",
        description: "Merancang company profile website dengan layout responsif dan bersih. Fokus pada peningkatan visual hierarchy untuk pengalaman pengguna yang lebih baik.",
        tags: ["Figma", "Wireframing", "Responsive Design", "Mockup"],
        linkHref: "https://www.figma.com/design/Nff9gHk4O65dlrWxaMN03i/Pangrangoweb?node-id=0-1&t=irUzbFCehbHJb4eT-1",
        image: Web3
    },
    {
        id: 4,
        category: "UI/UX Design",
        title: "Katalog PT.ZZF (Client ITHO)",
        description: "Merancang desain katalog produk untuk PT ZZF, serta merancang tampilan website bagian blog dengan ukuran desktop dan mobile.",
        tags: ["Figma", "Wireframing", "Prototyping", "Responsive Design"],
        linkHref: "https://www.figma.com/design/ul3byamNRj9pEGJOuZHica/ZZF-Web-2025?node-id=0-1&t=xvxBdu6FTx0ApOdU-1",
        image: Web4
    },
    {
        id: 5,
        category: "Other",
        title: "Sosial Media Pangrango",
        description: "Mendesain konten media sosial pangrango dengan ciri khas perusahaan mereka dan font yang stabil.",
        tags: ["Social Media Design", "Layout Design"],
        linkHref: "https://www.figma.com/design/nM2i2kLOGxzsgLis5IJNBZ/SOSIALMEDIA_PANGRANGO?node-id=0-1&t=34IifWxlizcfAFzo-1",
        image: Web5
    },
    {
        id: 6,
        category: "UI/UX Design",
        title: "Website Nevtik",
        description: "Merancang desain website single page untuk Nevtik yang berisi informasi tentang organisasi, bidang layanan yang tersedia, serta informasi lainnya.",
        tags: ["Figma", "User Flow", "Prototyping", "Mockup"],
        linkHref: "https://www.figma.com/design/32F8ytd720zJLaubDX7seS/Nevtik?node-id=0-1&t=mxFM4qZZdwEEGeGn-1",
        image: Web6
    },
    {
        id: 7,
        category: "UI/UX Design",
        title: "Flora Surge",
        description: "Merancang desain website yang fokus pada pertanian dengan memanfaatkan AI untuk menganalisis sektor hijau (tanaman, lahan, dll) di sekitar pengguna.",
        tags: ["Figma", "User Flow"],
        linkHref: "https://www.figma.com/design/YHoWWll05uvYsCAqF4c3uc/CAPSTONE?node-id=0-1&t=DIVJrdSvuJMezxRr-1",
        image: Web7
    }
];

export default function LatestProjectSection() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [activeProjectId, setActiveProjectId] = useState(null);

    const filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <section id="projects" className="relative w-full bg-white py-36 px-6">
            {/* Background Grid tipis */}
            <div className="absolute inset-0 pointer-events-none opacity-5"
                style={{
                    backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                }}
            />

            <div className="absolute left-[-80%] md:left-[-10%] top-[-8%] w-[580px] h-[580px] rounded-full bg-[#bd114a9c] blur-[120px] pointer-events-none" />
            <div className="absolute right-[-60%] md:right-[-10%] top-[35%] w-[580px] h-[580px] rounded-full bg-[#bd114a9c] blur-[120px] pointer-events-none" />

            <div className="container mx-auto relative z-10 flex flex-col items-center justify-center gap-4">
                <h2 className="relative z-10 font-bold text-center text-6xl md:text-8xl text-[#BD114A]"
                    style={{
                        WebkitTextStroke: "6px white",
                        filter: "drop-shadow(0px 0px 10px rgba(218, 52, 109, 0.7))",
                        paintOrder: "stroke fill"
                    }}>
                    My Latest Projects
                </h2>

                {/* Kategori Filter */}
                <div className="flex justify-center gap-3 mb-12">
                    {["All", "UI/UX Design", "Other"].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2 rounded-xl font-bold text-md transition-all border-2 ${activeCategory === cat
                                ? "bg-[#BD114A] text-white border-white"
                                : "bg-[#FCE7EF] text-[#BD114A] border-transparent hover:border-[#BD114A]"
                                }`}
                            style={{ filter: "drop-shadow(0px 0px 4px rgba(218, 52, 109, 0.7))" }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid Card */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mx-auto">
                    {filteredProjects.map((project) => {
                        const isMobileActive = activeProjectId === project.id;

                        return (
                            <div key={project.id}
                                // Trigger klik untuk mobile
                                onClick={() => setActiveProjectId(isMobileActive ? null : project.id)}
                                // Reset saat mouse keluar (Desktop)
                                onMouseLeave={() => setActiveProjectId(null)}
                                className={`bg-white border-[4px] border-[#BD114A] rounded-4xl p-8 transition-transform duration-300 hover:-translate-y-2 max-w-3xl mx-auto ${isMobileActive ? "-translate-y-2" : ""}`}
                                style={{ filter: "drop-shadow(0px 0px 10px rgba(218, 52, 109, 0.7))" }}>
                                
                                <div className="relative aspect-[4/3] rounded-xl border border-[#BD114A] overflow-hidden group">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:blur-[2px] ${isMobileActive ? "scale-105 blur-[2px]" : ""}`}
                                    />

                                    {/* Overlay "Lihat Desain" */}
                                    <div className={`absolute inset-0 bg-[#BD114A]/40 transition-opacity duration-300 flex items-center justify-center cursor-pointer group-hover:opacity-100 ${isMobileActive ? "opacity-100" : "opacity-0"}`}>
                                        <Link href={project.linkHref} target="_blank" className={`bg-white/30 backdrop-blur-md border-[3px] border-white px-8 py-4 rounded-[30px] flex items-center gap-3 shadow-2xl transition-transform duration-300 group-hover:scale-100 ${isMobileActive ? "scale-100" : "scale-90"}`}>
                                            <Link2 className="w-8 h-8 text-white stroke-[3px]" />
                                            <span className="text-white font-bold text-2xl tracking-tight">Lihat Desain</span>
                                        </Link>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2 my-4">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="px-4 py-1.5 bg-[#BD114A] text-white text-md font-bold rounded-full uppercase">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <h3 className="text-3xl font-black text-[#BD114A] mb-3 leading-[1.1]">
                                    {project.title}
                                </h3>
                                <p className="text-[#BD114A] text-lg font-medium leading-relaxed opacity-90">
                                    {project.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}