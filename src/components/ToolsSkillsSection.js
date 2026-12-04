'use client';
import { useState, useEffect, useRef } from 'react';
import {
    FileCode,
    Code2,
    Database,
    Layout,
    Globe,
    Box,
    Terminal
} from 'lucide-react';
import { SiCanva, SiCss, SiDocker, SiFigma, SiGithub, SiHtml5, SiJavascript, SiMikrotik, SiMysql, SiPhp, SiUbuntu } from 'react-icons/si';
import { BsTerminal } from 'react-icons/bs';
import { VscCode } from 'react-icons/vsc';

export default function ToolsSkillsSection() {
    const cardSkills = [
        {
            title: "Web & UI/UX Design",
            icon: <CodeIcon />,
            desc: "Fokus pada desain antarmuka, serta memahami dasar pemrograman web untuk membangun tampilan Website.",
            tags: ['Figma', 'Figjam', 'HTML', 'JS', 'CSS', 'PHP', 'MySQL']
        },
        {
            title: "Sysadmin",
            icon: <DbIcon />,
            desc: "Mengelola sistem operasi server, layanan jaringan, dan database agar infrastruktur berjalan stabil.",
            tags: ['Ubuntu', 'Putty', 'VirtualBox', 'Docker']
        },
        {
            title: "Networking",
            icon: <OtherIcon />,
            desc: "Membangun topologi jaringan, mengelola perangkat jaringan, dan menganalisis konektivitas.",
            tags: ['Mikrotik', 'Winbox', 'Cisco Packet Tracer']
        }
    ];

    const toolsData = [
        { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
        { name: 'CSS', icon: SiCss, color: '#1572B6' },
        { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
        { name: 'PHP', icon: SiPhp, color: '#777BB4' },
        { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
        { name: 'GitHub', icon: SiGithub, color: '#181717' },
        { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
        { name: 'Canva', icon: SiCanva, color: '#00C4CC' },
        { name: 'VS Code', icon: VscCode, color: '#007ACC' },
        { name: 'Winbox', icon: SiMikrotik, color: '#000000' },
        { name: 'PuTTY', icon: BsTerminal, color: '#0000FF' },
        { name: 'Ubuntu', icon: SiUbuntu, color: '#E95420' },
        { name: 'Docker', icon: SiDocker, color: '#2496ED' },
    ];

    const toolDatas = [...toolsData, ...toolsData, ...toolsData];

    const scrollRef = useRef(null);
    const isDragging = useRef(false);
    const isHovered = useRef(false);
    const startX = useRef(0);
    const scrollLeftStart = useRef(0);
    const requestRef = useRef();

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;

        const setInitialPosition = () => {
            el.scrollLeft = el.scrollWidth / 3;
        };
        
        setTimeout(setInitialPosition, 100);

        const animate = () => {
            if (!el) return;

            if (!isHovered.current && !isDragging.current) {
                el.scrollLeft += 1;
                
                if (el.scrollLeft >= (el.scrollWidth * 2) / 3) {
                    el.scrollLeft = el.scrollWidth / 3;
                }
            }
            requestRef.current = requestAnimationFrame(animate);
        };

        requestRef.current = requestAnimationFrame(animate);

        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, []);

    const handleStart = (e) => {
        isDragging.current = true;
        const pageX = e.pageX || (e.touches && e.touches[0].pageX);
        startX.current = pageX - el().offsetLeft;
        scrollLeftStart.current = el().scrollLeft;
    };

    const handleMove = (e) => {
        if (!isDragging.current) return;
        const pageX = e.pageX || (e.touches && e.touches[0].pageX);
        const x = pageX - el().offsetLeft;
        const walk = (x - startX.current) * 1.5;
        el().scrollLeft = scrollLeftStart.current - walk;
    };

    const handleEnd = () => {
        isDragging.current = false;
        if (el().scrollLeft >= (el().scrollWidth * 2) / 3 || el().scrollLeft <= 0) {
            el().scrollLeft = el().scrollWidth / 3;
        }
    };

    const el = () => scrollRef.current;

    return (
        <section id="skills" className="py-40 min-h-screen relative overflow-hidden bg-[#FCFBFB]">
            {/* Background Grid */}
            <div
                className="absolute inset-0 pointer-events-none z-0 opacity-15"
                style={{
                    backgroundImage: `
                        linear-gradient(#BFC3CA 1px, transparent 1px),
                        linear-gradient(90deg, #BFC3CA 1px, transparent 1px)
                    `,
                    backgroundSize: '70px 70px',
                    maskImage: 'linear-gradient(to bottom, black 90%, transparent)'
                }}
            />

            <div className="container relative z-10 mx-auto px-6 md:px-1">
                <div className="mb-12 md:mb-24 flex flex-col gap-1">
                    <h2
                        className="relative z-10 font-bold text-6xl md:text-8xl text-[#BD114A]"
                        style={{
                            WebkitTextStroke: "6px white",
                            filter: "drop-shadow(0px 0px 10px rgba(218, 52, 109, 0.7))",
                            paintOrder: "stroke fill"
                        }}
                    >
                        Skills
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 items-stretch">
                    {cardSkills.map((tool, index) => (
                        <SkillCard key={index} {...tool} />
                    ))}
                </div>
            </div>

            <div className="relative w-full overflow-hidden py-0 md:py-12">
                <style>{`
                    .no-scrollbar::-webkit-scrollbar { display: none; }
                    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                `}</style>

                <div className="w-full relative z-10 py-16">
                    <div className="w-full mx-auto relative z-10">
                        <div
                            ref={scrollRef}
                            className={`flex w-full overflow-x-auto no-scrollbar gap-4 md:gap-6 py-8 transition-all duration-300 ${isHovered ? 'cursor-grabbing' : 'cursor-grab'}`}
                            onMouseDown={handleStart}
                            onMouseMove={handleMove}
                            onMouseUp={handleEnd}
                            onMouseLeave={() => { 
                                handleEnd(); 
                                isHovered.current = false;
                            }}
                            onMouseEnter={() => { 
                                isHovered.current = true;
                            }}
                            onTouchStart={(e) => { 
                                isHovered.current = true; 
                                handleStart(e); 
                            }}
                            onTouchMove={handleMove}
                            onTouchEnd={() => { 
                                isHovered.current = false; 
                                handleEnd(); 
                            }}
                        >
                            {toolDatas.map((tool, index) => {
                                const Icon = tool.icon;
                                return (
                                    <div
                                        key={index}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        className="flex flex-col items-center justify-start pt-6 flex-shrink-0 group rounded-[60px] md:rounded-[99px] border-[3px] border-white w-[100px] h-[140px] md:w-[140px] md:h-[240px]"
                                        style={{
                                            backgroundColor: '#BD114A',
                                            boxShadow: '0 0 16px rgba(189, 17, 94, 1)',
                                        }}
                                    >
                                        <div className="rounded-full bg-white flex items-center justify-center transition-colors duration-300 group-hover:bg-white/90 p-3 sm:p-4 md:p-5">
                                            <Icon className="drop-shadow-md w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14" style={{ color: tool.color }} />
                                        </div>
                                        <span className="text-white font-bold text-sm sm:text-lg md:text-xl mt-2 sm:mt-3 md:mt-4 text-center leading-tight select-none">
                                            {tool.name}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function SkillCard({ title, icon, desc, tags }) {
    const [isActive, setIsActive] = useState(false);

    const handleClick = () => {
        setIsActive(!isActive);
    };

    return (
        <div 
            className="relative h-full group cursor-pointer outline-none"
            onClick={handleClick}
            onMouseLeave={() => setIsActive(false)} 
        >
            <div className={`absolute inset-0 bg-[#990B38] rounded-3xl z-0 transition-all duration-300 
                ${isActive ? 'translate-y-4 -translate-x-4 opacity-100' : 'group-hover:translate-y-4 group-hover:-translate-x-4 opacity-0 group-hover:opacity-100'}`} 
            />

            <div className={`relative z-10 p-8 md:p-10 rounded-3xl h-full flex flex-col border-[3px] border-[#BD114A] transition-all duration-300
                ${isActive 
                    ? 'bg-[#BD114A] text-white -translate-y-2 border-transparent shadow-none'
                    : 'bg-white text-[#BD114A] shadow-amber-200 shadow-md hover:shadow-none group-hover:bg-[#BD114A] group-hover:text-white group-hover:border-transparent group-hover:-translate-y-2'
                }`}
            >
                {/* Background Gradient Layer */}
                <div className={`absolute inset-0 rounded-3xl transition-opacity duration-300 -z-10 
                    ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                    style={{ background: `linear-gradient(to bottom, #BD114A 0%, #BD114AC9 50%, #BD114AA1 100%)` }} 
                />

                <div className={`mb-6 transition-colors ${isActive ? 'text-white' : 'group-hover:text-white'}`}>
                    <div className={`inline-block p-3 border-2 border-current rounded-2xl transition-transform duration-500 
                        ${isActive ? 'rotate-[360deg]' : 'group-hover:rotate-[360deg]'}`}>
                        {icon}
                    </div>
                </div>

                <h2 className="text-3xl md:text-4xl font-black mb-4 uppercase tracking-tight text-[#BD114A] transition-colors 
                    group-hover:text-white]"
                    style={{
                        WebkitTextStroke: "4px white", 
                        filter: "drop-shadow(0px 0px 10px rgba(255, 161, 19, 0.2))",
                        paintOrder: "stroke fill"
                    }}>
                    {title}
                </h2>

                <p className={`text-sm md:text-lg leading-relaxed mb-8 flex-grow font-semibold 
                    ${isActive ? 'text-white' : 'group-hover:text-white'}`}>
                    {desc}
                </p>

                <div className={`flex flex-wrap gap-2 md:gap-3 ${isActive ? 'text-white' : 'group-hover:text-white'}`}>
                    {tags.map((tech) => (
                        <span key={tech} 
                            className={`px-4 py-1.5 border border-current rounded-full text-xs md:text-sm font-medium transition-colors 
                            ${isActive 
                                ? 'bg-white text-[#BD114A]' 
                                : 'hover:bg-[#BD114A] hover:text-white group-hover:hover:bg-white group-hover:hover:text-[#BD114A]'}`}>
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

const CodeIcon = () => (
    <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
);

const DbIcon = () => (
    <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
    </svg>
);

const OtherIcon = () => (
    <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
);