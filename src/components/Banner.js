'use client';

export default function MarqueeBanner() {
    const titles = ['UI/UX Designer', 'SysAdmin', 'Networking'];

    const SparkleIcon = () => (
        <svg
            className="w-5 h-5 md:w-6 md:h-6 mx-4 md:mx-6 flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );

    return (
        <div className="w-full bg-[#BD114A] text-white py-6 overflow-hidden relative flex rotate-[-2deg] z-20 shadow-xl">

            <style jsx>{`
                @keyframes marquee {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 30s linear infinite;
                }
            `}</style>

            <div className="flex whitespace-nowrap animate-marquee w-max relative z-10">
                {[...Array(30)].map((_, i) => (
                    <div key={i} className="flex items-center text-lg md:text-xl font-bold uppercase tracking-wider">
                        <SparkleIcon />
                        <span>{titles[i % titles.length]}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}