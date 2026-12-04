'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Home, User, Trophy, Code, Briefcase, FolderOpen, Menu, X, MessageCircle } from 'lucide-react';
import React, { useState } from 'react';
import { Link as ScrollLink } from 'react-scroll'; // Import Link dari react-scroll
import { FaInstagram, FaLinkedin } from 'react-icons/fa';
import Link from 'next/link';

const navItems = [
    { to: 'home', icon: Home, label: 'Home' },
    { to: 'about', icon: User, label: 'About Me' },
    { to: 'skills', icon: Code, label: 'Skills' },
    { to: 'projects', icon: FolderOpen, label: 'Projects' },
    { to: 'certification', icon: Briefcase, label: 'Certification' },
    { to: 'education', icon: Briefcase, label: 'Education' },
];

const socialItems = [
    // { href: 'https://wa.me/yournumber', icon: MessageCircle, label: 'WhatsApp' },
    { href: 'https://www.instagram.com/teraarenh/', icon: FaInstagram, label: 'Instagram' },
    { href: 'https://www.linkedin.com/in/putri-nur-aini-id', icon: FaLinkedin, label: 'LinkedIn' },
];

export default function Navbar() {
    const [mobileNavOpen, setMobileNavOpen] = useState(false);

    return (
        <>
            {/* ================= DESKTOP NAVBAR ================= */}
            <nav className="hidden lg:flex justify-center pt-6 z-50 fixed top-0 left-0 right-0">
                <div className="rounded-full px-8 py-4 shadow-lg bg-white border border-neutral-300 flex items-center gap-6" style={{ boxShadow: '0 4px 6px rgba(194, 167, 167, 0.25)' }}>
                    <ul className="flex gap-6 items-center flex-wrap justify-center">
                        {navItems.map((item) => (
                            <li key={item.label}>
                                <ScrollLink
                                    to={item.to}
                                    spy={true}
                                    smooth={true}
                                    offset={-100} // Jarak agar konten tidak tertutup navbar (sesuaikan pixelnya)
                                    duration={500}
                                    activeClass="text-white bg-[#BD114A] rounded-3xl px-4 py-2" // Style saat section aktif
                                    className="font-medium text-lg text-[#BD114A] transition-all duration-200 whitespace-nowrap cursor-pointer hover:text-[#860d35]">
                                    {item.label}
                                </ScrollLink>
                            </li>
                        ))}
                    </ul>

                    <div className="w-px h-6 bg-neutral-300 mx-2"></div>

                    <ul className="flex gap-4 items-center">
                        {socialItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={item.label}
                                        className="transition-transform hover:scale-110 flex"
                                        style={{ color: '#BD114A' }}
                                    >
                                        <Icon size={22} />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </nav>

            {/* ================= MOBILE NAVBAR ================= */}
            <nav className="lg:hidden fixed top-0 left-0 right-0 z-50 pt-6 px-4">
                <div className="rounded-full px-6 py-3 shadow-lg bg-white border border-neutral-300 flex justify-between items-center" style={{ boxShadow: '0 4px 6px rgba(194, 167, 167, 0.25)' }}>
                    <span className="font-bold text-xl ml-2" style={{ color: '#BD114A' }}>
                        Portfolio
                    </span>
                    <button
                        onClick={() => setMobileNavOpen(!mobileNavOpen)}
                        aria-label="Toggle Menu"
                        className="p-1 rounded-md transition-all active:scale-95"
                        style={{ color: '#BD114A' }}
                    >
                        {mobileNavOpen ? <X size={26} /> : <Menu size={26} />}
                    </button>
                </div>
            </nav>

            {/* ================= MOBILE DROPDOWN MENU ================= */}
            <AnimatePresence>
                {mobileNavOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="lg:hidden fixed top-[90px] left-4 right-4 bg-white z-40 border border-neutral-300 shadow-lg rounded-3xl overflow-hidden"
                        style={{ boxShadow: '0 8px 16px rgba(194, 167, 167, 0.15)' }}
                    >
                        <div className="flex flex-col px-6 py-4 gap-2 max-h-[75vh] overflow-y-auto">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <ScrollLink
                                        key={item.label}
                                        to={item.to}
                                        spy={true}
                                        smooth={true}
                                        offset={-110}
                                        duration={500}
                                        onClick={() => setMobileNavOpen(false)}
                                        activeClass='scale-95 text-white bg-[#BD114A] rounded-3xl px-4 py-2'
                                        className="flex items-center gap-4 py-3 text-[#BD114A] border-b border-neutral-100 transition-colors hover:bg-pink-50 rounded-lg px-2 cursor-pointer">
                                        <Icon size={20} />
                                        <span className="font-medium text-lg">{item.label}</span>
                                    </ScrollLink>
                                );
                            })}

                            <div className="mt-4 mb-2">
                                <p className="text-sm font-semibold text-neutral-400 mb-4 text-center">Connect With Me</p>
                                <div className="flex justify-center gap-6">
                                    {socialItems.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <Link
                                                key={item.label}
                                                href={item.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-3 bg-pink-50 rounded-full transition-transform active:scale-90"
                                                style={{ color: '#BD114A' }}
                                            >
                                                <Icon size={24} />
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}