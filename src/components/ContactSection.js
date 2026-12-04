"use client";
import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { FaFacebookSquare, FaLinkedin, FaInstagram } from 'react-icons/fa';
import Link from 'next/link';

const ContactSection = () => {
    return (
        <section className="bg-slate-50 flex items-center justify-center px-6 pb-12 font-sans">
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

            <div className="container w-full bg-[#E18AAA] rounded-3xl md:rounded-[40px] p-8 md:p-12 flex flex-col md:flex-row gap-12 items-center shadow-2xl">

                <div className="w-full md:w-1/2 text-[#BD114A]">
                    <h2 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight drop-shadow-sm"
                        style={{
                            WebkitTextStroke: "6px white",
                            filter: "drop-shadow(0px 0px 20px rgba(218, 52, 109, 0.7))",
                            paintOrder: "stroke fill"
                        }}>
                        My Social Media
                    </h2>
                    <p className="text-2xl mb-10 text-[#BD114A] font-bold"
                        style={{
                            WebkitTextStroke: "3px white",
                            filter: "drop-shadow(0px 0px 20px rgba(218, 52, 109, 0.7))",
                            paintOrder: "stroke fill"
                        }}>
                        I’m open to being contacted and will use the information you provide to connect 
                        with you and discuss ideas, projects, or collaboration opportunities.
                    </p>

                    <div className="flex items-center gap-3 mb-4 group cursor-pointer">
                        {/* <div className="bg-white/20 p-2 rounded-lg group-hover:bg-white/30 transition-all">
                            <Mail size={20} />
                        </div> */}
                        <span className="text-2xl text-[#BD114A] font-bold border-b-2 border-transparent group-hover:border-white transition-all"
                            style={{
                                WebkitTextStroke: "3px white",
                                filter: "drop-shadow(0px 0px 20px rgba(218, 52, 109, 0.7))",
                                paintOrder: "stroke fill"
                            }}>
                            gmail: ptriaysha@gmail.com
                        </span>
                    </div>

                    <div className="flex gap-2">
                        {/* <SocialIcon bg="bg-[#BD114A]" icon={<MessageCircle fill="white" />} href={''} /> */}
                        <SocialIcon bg="bg-[#BD114A]" icon={<FaLinkedin fill="white" />} href={'https://www.linkedin.com/in/putri-nur-aini-id'} />
                        <SocialIcon bg="bg-[#BD114A]" icon={<FaInstagram fill="white" />} href={'https://www.instagram.com/teraarenh/'} />
                    </div>
                </div>

                <div className="w-full md:w-1/2">
                    <div className="bg-white/20 backdrop-blur-md rounded-[32px] p-8 shadow-inner border border-white/30">
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="text-xl font-semibold w-full px-6 py-4 rounded-2xl bg-pink-100/50 border border-white focus:ring-2 focus:ring-white outline-none placeholder:text-white placeholder:text-shadow-amber-400 placeholder:text-shadow-xs text-white transition-all"
                                />
                            </div>
                            <div>
                                <textarea
                                    rows="4"
                                    placeholder="Message"
                                    className="text-xl font-semibold w-full px-6 py-4 rounded-2xl bg-pink-100/50 border border-white focus:ring-2 focus:ring-white outline-none placeholder:text-white placeholder:text-shadow-amber-400 placeholder:text-shadow-xs text-white transition-all resize-none"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full py-4 rounded-2xl bg-[#C2185B] text-white font-bold text-lg border border-white hover:bg-[#AD1457] active:scale-[0.98] transition-all shadow-lg mt-2">
                                Submit
                            </button>
                        </form>
                    </div>
                </div>

            </div>
        </section>
    );
};

const SocialIcon = ({ bg, icon, href }) => (
    <Link
        href={href}
        className={`${bg} w-12 h-12 flex items-center justify-center rounded-xl text-white hover:scale-110 hover:-translate-y-1 transition-all shadow-md`}
    >
        {React.cloneElement(icon, { size: 24 })}
    </Link>
);

export default ContactSection;