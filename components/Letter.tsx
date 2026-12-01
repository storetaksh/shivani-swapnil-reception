import React, { useRef, useState, useEffect } from "react";
import { MapPin, Calendar, ChevronDown, Phone } from "lucide-react";
import RSVPForm from "./features/RSVPForm";

const FlowerAnimations = () => (
    <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes sway {
            0%, 100% { transform: rotate(-3deg) translateY(0); }
            50% { transform: rotate(3deg) translateY(-5px); }
        }
        @keyframes sway-reverse {
            0%, 100% { transform: rotate(3deg) translateY(-5px); }
            50% { transform: rotate(-3deg) translateY(0); }
        }
        @keyframes gentle-pulse {
            0%, 100% { transform: scale(1) translateY(0); opacity: 0.7; }
            50% { transform: scale(1.02) translateY(-10px); opacity: 1; }
        }
        .anim-sway { animation: sway 8s ease-in-out infinite; transform-origin: bottom center; }
        .anim-sway-reverse { animation: sway-reverse 9s ease-in-out infinite; transform-origin: top right; }
        .anim-gentle { animation: gentle-pulse 12s ease-in-out infinite; transform-origin: center; }
    `}} />
);

const CountdownTimer = ({ targetDate }: { targetDate: string }) => {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date().getTime();
            const target = new Date(targetDate).getTime();
            const distance = target - now;

            if (distance < 0) {
                clearInterval(interval);
                return;
            }

            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000)
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [targetDate]);

    return (
        <div className="flex justify-center items-center gap-2 md:gap-4 my-6 w-full max-w-sm mx-auto">
            {Object.entries(timeLeft).map(([unit, value], index) => (
                <React.Fragment key={unit}>
                    <div className="flex flex-col items-center justify-center p-3 min-w-[55px] md:min-w-[75px] border border-[#F4EFE6]/30 rounded-md bg-[#F4EFE6]/5 shadow-sm relative overflow-hidden group">
                        <span className="font-sans font-bold text-2xl md:text-3xl mb-1 text-[#F4EFE6]">{value.toString().padStart(2, '0')}</span>
                        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#F4EFE6]/20 to-transparent mb-1.5"></div>
                        <span className="font-sans text-[8px] md:text-[10px] uppercase tracking-widest text-[#F4EFE6]/70 font-semibold">{unit}</span>
                    </div>
                    {index < 3 && <span className="text-[#F4EFE6]/40 text-lg mb-4 animate-pulse">:</span>}
                </React.Fragment>
            ))}
        </div>
    );
};

const RoseOne = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 100 200" className={className} fill="none" stroke="currentColor" strokeWidth="0.8">
        {/* Main Stem/Branch */}
        <path d="M 50 190 Q 35 140 45 90 Q 50 70 45 50" />

        {/* Prominent side branch */}
        <path d="M 42 120 Q 15 110 5 80" />
        <path d="M 47 95 Q 75 80 85 50" />

        {/* Leaves on left branch */}
        <path d="M 30 115 Q 20 100 15 110 Q 25 125 30 115 Z" />
        <path d="M 18 97 Q 5 95 10 105 Q 20 105 18 97 Z" />
        <path d="M 8 83 Q -5 70 0 85 Q 10 90 8 83 Z" />

        {/* Leaves on right branch */}
        <path d="M 60 88 Q 75 90 70 100 Q 55 98 60 88 Z" />
        <path d="M 75 65 Q 90 60 85 75 Q 70 78 75 65 Z" />
        <path d="M 82 55 Q 95 45 95 60 Q 85 70 82 55 Z" />

        {/* Mid Leaves on main stem */}
        <path d="M 48 150 Q 65 140 60 155 Q 45 160 48 150 Z" />
        <path d="M 40 170 Q 25 180 30 165 Q 45 155 40 170 Z" />

        {/* Flower Base Structure */}
        <path d="M 35 45 C 35 60 55 60 55 45 C 45 55 45 55 35 45" />

        {/* Elegant Rose Head (Profile View) */}
        <path d="M 45 50 C 20 40 30 10 45 20 C 60 10 70 40 45 50 Z" />
        <path d="M 45 45 C 30 35 35 15 45 25 C 55 15 60 35 45 45 Z" />
        <path d="M 45 40 C 35 35 40 20 45 30 C 50 20 55 35 45 40 Z" />
    </svg>
);

const RoseTwo = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 150 150" className={className} fill="none" stroke="currentColor" strokeWidth="0.8">
        <g transform="translate(75, 75)">
            {/* Outer Petals */}
            <path d="M -20 -60 C -50 -50 -60 -20 -40 0 C -60 20 -50 50 -20 60 C 0 70 20 70 40 40 C 60 20 50 -20 20 -40 C 0 -60 -10 -60 -20 -60 Z" />
            <path d="M -40 0 C -30 -30 10 -50 20 -40" />
            <path d="M 40 40 C 30 60 -10 60 -20 60" />
            <path d="M -20 60 C -50 40 -40 0 -40 0" />
            <path d="M 20 -40 C 60 -20 50 20 40 40" />

            {/* Mid Petals */}
            <path d="M -10 -35 C -30 -25 -35 -5 -25 15 C -30 35 -10 45 10 35 C 30 30 35 10 25 -10 C 20 -30 0 -40 -10 -35 Z" />
            <path d="M -25 15 C -20 -15 0 -25 10 -35" />
            <path d="M 10 35 C 30 15 20 -10 25 -10" />
            <path d="M 10 35 C -10 50 -30 30 -25 15" />

            {/* Inner Petals */}
            <path d="M -5 -20 C -20 -10 -20 5 -10 15 C -15 25 0 25 10 15 C 20 5 15 -10 5 -15 C 0 -20 -5 -20 -5 -20 Z" />
            <path d="M -10 15 C -10 0 5 -10 5 -15" />
            <path d="M 10 15 C 20 0 10 -15 5 -15" />

            {/* Core Petals */}
            <path d="M -5 -5 C -10 5 0 10 5 5 C 10 0 0 -10 -5 -5 Z" />

            {/* Small center curl */}
            <path d="M 2 2 C -2 5 -5 0 0 -2 C 3 -2 2 2 2 2 Z" />
        </g>
    </svg>
);


const ScallopedFrame = ({
    insetClass,
    borderColor,
    bgColor,
    wClass, hClass,
    xClass, yClass
}: {
    insetClass: string, borderColor: string, bgColor: string,
    wClass: string, hClass: string, xClass: string, yClass: string
}) => (
    <div className={`absolute ${insetClass} pointer-events-none z-0`}>
        {/* Top line */}
        <div className={`absolute top-0 ${xClass} h-px ${bgColor}`} />
        {/* Bottom line */}
        <div className={`absolute bottom-0 ${xClass} h-px ${bgColor}`} />
        {/* Left line */}
        <div className={`absolute ${yClass} left-0 w-px ${bgColor}`} />
        {/* Right line */}
        <div className={`absolute ${yClass} right-0 w-px ${bgColor}`} />

        {/* Corner TL */}
        <div className={`absolute top-0 left-0 ${wClass} ${hClass} border-r border-b rounded-br-full ${borderColor}`} />
        {/* Corner TR */}
        <div className={`absolute top-0 right-0 ${wClass} ${hClass} border-l border-b rounded-bl-full ${borderColor}`} />
        {/* Corner BL */}
        <div className={`absolute bottom-0 left-0 ${wClass} ${hClass} border-r border-t rounded-tr-full ${borderColor}`} />
        {/* Corner BR */}
        <div className={`absolute bottom-0 right-0 ${wClass} ${hClass} border-l border-t rounded-tl-full ${borderColor}`} />
    </div>
);

export default function Letter({ isOpen, onClose, className, weddingData }: { isOpen: boolean, onClose?: () => void, className?: string, weddingData?: any }) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [isUnfolded, setIsUnfolded] = useState(false);

    const totalSections = 4;

    const themeConfig: string = 'light';

    const t = {
        bg: themeConfig === 'light' ? 'bg-[#F4EFE6]' : 'bg-[#6B0D1E]',
        textMain: themeConfig === 'light' ? 'text-[#9c2b2e]' : 'text-[#E6C27A]',
        textMuted: themeConfig === 'light' ? 'text-stone-700' : 'text-[#E6C27A]/80',
        textLight: themeConfig === 'light' ? 'text-stone-500' : 'text-[#E6C27A]/60',
        textAccent: themeConfig === 'light' ? 'text-[#c69a53]' : 'text-[#E6C27A]',
        border: themeConfig === 'light' ? 'border-[#c69a53]' : 'border-[#E6C27A]/30',
        btnSolid: themeConfig === 'light' ? 'bg-[#9c2b2e] text-stone-100 hover:bg-[#802225]' : 'bg-[#E6C27A] text-[#6B0D1E] hover:bg-[#FCEBAE]',
        btnOutline: themeConfig === 'light' ? 'border-[#9c2b2e]/50 bg-transparent text-[#9c2b2e] hover:bg-stone-100' : 'border-[#E6C27A]/50 bg-transparent text-[#E6C27A] hover:bg-[#E6C27A]/10',
        card: themeConfig === 'light' ? 'border-stone-300/50 bg-white/40' : 'border-[#E6C27A]/20 bg-[#E6C27A]/10',
        lineBreak: themeConfig === 'light' ? 'opacity-30 invert-0 sepia' : 'opacity-80 invert brightness-200 sepia hue-rotate-[-30deg] saturate-200',
        sealOrbit: themeConfig === 'light' ? 'fill-stone-600/80' : 'fill-[#E6C27A]/90',
        navBtnBg: themeConfig === 'light' ? 'bg-[#F4EFE6]/90 border-[#c69a53]/30 hover:bg-[#F4EFE6]' : 'bg-[#6B0D1E]/80 border-[#E6C27A]/30 hover:bg-[#6B0D1E]',
        navBtnText: themeConfig === 'light' ? 'text-[#9c2b2e]' : 'text-[#E6C27A]',
        navBtnIcon: themeConfig === 'light' ? 'text-[#9c2b2e]' : 'text-[#E6C27A]',
    };

    const groomFirstName = weddingData?.couple?.groom?.name?.split(' ')[0] || 'Swapnil';
    const brideFirstName = weddingData?.couple?.bride?.name?.split(' ')[0] || 'Shivani';
    const hostName = weddingData?.person?.name || `${brideFirstName} & ${groomFirstName}`;
    const eventType = weddingData?.eventType || 'Reception Ceremony';
    const [eventTitleLine1, ...eventTitleRest] = eventType.split(' ');
    const eventTitleLine2 = eventTitleRest.join(' ').toLowerCase();
    const mainCelebration = weddingData?.celebrations?.[0];
    const fullVenue: string = mainCelebration?.venue || '';
    const commaIndex = fullVenue.indexOf(',');
    const venueTitle = mainCelebration?.venueTitle || (commaIndex !== -1 ? fullVenue.slice(0, commaIndex).trim() : fullVenue);
    const venueAddress = mainCelebration?.venueAddress || (commaIndex !== -1 ? fullVenue.slice(commaIndex + 1).trim() : '');
    const eventContacts: Array<{ name: string; phone: string }> = weddingData?.contact?.contacts || [];

    const generateCalendarLink = (celebration: any) => {
        if (!celebration) return "#";
        const title = encodeURIComponent(`${hostName}'s ${celebration.name || eventType}`);
        const details = encodeURIComponent("We are so excited to celebrate with you!");
        const location = encodeURIComponent(celebration.venue || "");

        let dates = "";
        try {
            // Manual parsing to avoid Server UTC timezone hydration mismatches
            const dStr = celebration.date; // "May 6, 2026"
            const tStr = celebration.time; // "01:00 PM"
            const months: Record<string, string> = { "Jan": "01", "Feb": "02", "Mar": "03", "Apr": "04", "May": "05", "Jun": "06", "Jul": "07", "Aug": "08", "Sep": "09", "Oct": "10", "Nov": "11", "Dec": "12" };

            const mMatch = dStr.match(/([a-zA-Z]+) (\d+), (\d+)/);
            const tMatch = tStr.match(/(\d+):(\d+)\s*(AM|PM)/i);

            if (mMatch && tMatch) {
                const month = months[mMatch[1].substring(0, 3)] || "05";
                const day = mMatch[2].padStart(2, '0');
                const year = mMatch[3];

                let hour12 = parseInt(tMatch[1], 10);
                const min = tMatch[2];
                const ampm = tMatch[3].toUpperCase();

                if (ampm === "PM" && hour12 < 12) hour12 += 12;
                if (ampm === "AM" && hour12 === 12) hour12 = 0;

                const startHour = hour12.toString().padStart(2, '0');
                const endHour = ((hour12 + 4) % 24).toString().padStart(2, '0');

                // Format: 20260506T130000 (No Z character, meaning it is local to ctz)
                const dateStrStart = `${year}${month}${day}T${startHour}${min}00`;
                const dateStrEnd = `${year}${month}${day}T${endHour}${min}00`;

                dates = `&dates=${dateStrStart}/${dateStrEnd}&ctz=Asia/Kolkata`;
            }
        } catch (e) { }

        return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}${dates}&details=${details}&location=${location}`;
    };

    // Wait for the envelope to physically open before showing the first text
    useEffect(() => {
        if (isOpen) {
            // Reset physical scroll position while out of sight before sliding up
            if (scrollContainerRef.current) {
                scrollContainerRef.current.scrollTop = 0;
            }
            // 1200ms matches the envelope opening transition
            const timer = setTimeout(() => setIsUnfolded(true), 1200);
            return () => clearTimeout(timer);
        } else {
            setIsUnfolded(false);
            setActiveIndex(0); // Reset scroll on close
        }
    }, [isOpen]);

    // Track scroll position to determine which section to show
    const handleScroll = () => {
        if (!scrollContainerRef.current) return;
        const { scrollTop, clientHeight } = scrollContainerRef.current;
        const newIndex = Math.round(scrollTop / clientHeight);
        if (newIndex !== activeIndex) {
            setActiveIndex(newIndex);
        }
    };

    // Auto-scroll to the next section
    const scrollToNext = () => {
        if (!scrollContainerRef.current) return;
        const nextIndex = activeIndex + 1;
        if (nextIndex < totalSections) {
            scrollContainerRef.current.scrollTo({
                top: nextIndex * scrollContainerRef.current.clientHeight,
                behavior: "smooth"
            });
        }
    };

    return (
        <div
            className={`origin-bottom flex flex-col transition-all duration-1500 ease-[cubic-bezier(0.2,0.8,0.3,1)] ${className} ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
            style={{
                transform: `translateY(${isOpen ? "0%" : "100%"})`,
                width: "100%",
                zIndex: isOpen ? 40 : 10,
                transitionDelay: isOpen ? '300ms' : '0ms'
            }}
        >
            <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                className={`w-full relative shadow-2xl rounded-sm overflow-x-hidden snap-y snap-mandatory scroll-smooth ${isOpen ? 'overflow-y-auto' : 'overflow-y-hidden'} bg-[#F1EEE5] border-l-[6px] border-r-[6px] border-[#c69a53]`}
                style={{ height: "90dvh" }}
            >
                {/* STATIC BACKGROUND */}
                <div className="sticky top-0 left-0 w-full h-[90dvh] z-0 pointer-events-none overflow-hidden">
                    
                    {/* RED ARCH BACKGROUND */}
                    <div className="absolute top-[8vh] left-2 right-2 bottom-0 md:left-6 md:right-6 bg-[#9c2b2e] rounded-t-full shadow-[inset_0_0_20px_rgba(0,0,0,0.3)] flex flex-col items-center">
                        {/* INNER GOLDEN BORDER */}
                        <div className="absolute inset-2 md:inset-4 border border-[#c69a53]/60 rounded-t-full pointer-events-none"></div>

                        {/* LEFT BOW */}
                        <div className="absolute -left-2 -top-2 md:-left-4 md:-top-4 w-32 h-32 md:w-48 md:h-48 z-10 pointer-events-none rotate-[-15deg] drop-shadow-lg">
                            <img src="/assets/images/red_bow_corner.webp" className="w-full h-full object-contain" alt="Red Bow" />
                        </div>

                        {/* RIGHT BOW */}
                        <div className="absolute -right-2 -top-2 md:-right-4 md:-top-4 w-32 h-32 md:w-48 md:h-48 z-10 pointer-events-none rotate-[15deg] drop-shadow-lg" style={{ transform: 'scaleX(-1) rotate(-15deg)' }}>
                            <img src="/assets/images/red_bow_corner.webp" className="w-full h-full object-contain" alt="Red Bow" />
                        </div>
                    </div>
                </div>

                {/* FIXED CONTENT WRAPPER */}
                <div className="sticky top-0 left-0 w-full h-[90dvh] z-10 flex flex-col items-center justify-center p-6 md:p-8 -mt-[90dvh]">

                    {/* SECTION 0: THE INTRO */}
                    <div className={`absolute inset-0 pt-[15vh] pb-32 md:pb-24 flex flex-col items-center justify-start text-center px-6 md:px-10 transition-all duration-1000 ease-out z-20
                        ${activeIndex === 0
                            ? (isUnfolded ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-8 pointer-events-none")
                            : "opacity-0 -translate-y-8 pointer-events-none"}`}
                    >
                        <p className={`font-sans uppercase tracking-[0.4em] text-[9px] md:text-[11px] mt-8 mb-6 font-semibold text-[#F4EFE6]/90`}>
                            YOU ARE INVITED TO
                        </p>

                        <h1 className={`font-serif uppercase tracking-[0.1em] text-[28px] md:text-[36px] font-black mb-4 text-[#E6C27A] leading-tight drop-shadow-md`}>
                            {hostName}&apos;s
                        </h1>

                        <h2 className={`font-script text-[60px] md:text-[80px] leading-[0.7] drop-shadow-sm text-[#F4EFE6] mb-3`}>
                            {eventTitleLine1}
                        </h2>
                        
                        {eventTitleLine2 && (
                            <h3 className={`font-script text-[45px] md:text-[60px] leading-[0.8] drop-shadow-sm mb-10 text-[#F4EFE6]`}>
                                {eventTitleLine2}
                            </h3>
                        )}

                        <p className={`font-serif tracking-[0.05em] text-[13px] md:text-[15px] leading-relaxed max-w-[300px] md:max-w-md text-[#F4EFE6]/90 mb-8`}>
                            {weddingData?.messages?.inviteText || `With immense joy and heartfelt happiness, we request the honor of your presence at the ${eventType} of ${hostName}.`}
                        </p>

                        <div className={`font-sans uppercase tracking-[0.2em] text-[11px] md:text-[13px] font-bold text-[#F4EFE6]/90 mb-3`}>
                            AT {mainCelebration?.time || "07:00 PM"} ONWARDS
                        </div>

                        <div className={`font-sans uppercase tracking-[0.15em] text-[20px] md:text-[24px] font-black text-[#E6C27A] drop-shadow-sm`}>
                            {mainCelebration?.date || "December 19, 2026"}
                        </div>
                    </div>

                    {/* SECTION 1: THE EVENT DETAILS */}
                    <div className={`absolute inset-0 pt-[15vh] pb-32 md:pb-24 flex flex-col items-center justify-center text-center px-6 md:px-10 transition-all duration-1000 ease-out ${activeIndex === 1 ? "opacity-100 translate-y-0 pointer-events-auto delay-200" : "opacity-0 translate-y-8 pointer-events-none"}`}>
                        <h2 className={`font-sans uppercase tracking-[0.2em] text-[28px] md:text-[36px] font-bold text-[#F4EFE6] mb-2 md:mb-4`}>
                            WHEN &amp; WHERE
                        </h2>
                        
                        <p className={`font-sans text-[12px] md:text-[14px] leading-relaxed text-[#F4EFE6]/90 max-w-[280px] md:max-w-xs mx-auto mb-6 md:mb-10`}>
                            We cannot wait to share this beautiful evening with our closest friends and family.
                        </p>

                        <div className={`w-full max-w-sm flex flex-col items-center gap-6 md:gap-10`}>
                            {/* Calendar Block */}
                            <div className="flex flex-col items-center">
                                <Calendar className="w-5 h-5 md:w-6 md:h-6 text-[#E6C27A] mb-3" strokeWidth={1.5} />
                                <span className={`font-sans uppercase tracking-[0.15em] text-[16px] md:text-[18px] font-bold text-[#F4EFE6] mb-1`}>
                                    {mainCelebration?.date || "December 19, 2026"}
                                </span>
                                <span className={`font-sans text-[12px] md:text-[14px] text-[#F4EFE6]/80 mb-4`}>
                                    {mainCelebration?.time ? `${mainCelebration.time} onwards` : "07:00 PM onwards"}
                                </span>
                                <a
                                    href={generateCalendarLink(mainCelebration)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`px-8 py-3.5 rounded-full text-[10px] md:text-[11px] uppercase tracking-[0.15em] font-bold bg-[#F4EFE6] text-[#9c2b2e] hover:bg-[#E6C27A] transition-colors flex items-center justify-center gap-2.5 shadow-lg active:scale-95`}
                                >
                                    <Calendar className="w-4 h-4" />
                                    ADD TO CALENDAR
                                </a>
                            </div>

                            {/* Location Block */}
                            <div className="flex flex-col items-center">
                                <MapPin className="w-5 h-5 md:w-6 md:h-6 text-[#E6C27A] mb-3" strokeWidth={1.5} />
                                <span className={`font-sans uppercase tracking-[0.15em] text-[15px] md:text-[17px] font-bold text-[#F4EFE6] mb-1 leading-tight max-w-[250px] md:max-w-xs`}>
                                    {venueTitle}
                                </span>
                                {venueAddress && (
                                    <span className={`font-sans text-[12px] md:text-[14px] text-[#F4EFE6]/80 mb-4 text-center max-w-[280px]`}>
                                        {venueAddress}
                                    </span>
                                )}
                                <a
                                    href={mainCelebration?.googleMapsUrl || "#"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`px-8 py-3.5 rounded-full text-[10px] md:text-[11px] uppercase tracking-[0.15em] font-bold bg-[#F4EFE6] text-[#9c2b2e] hover:bg-[#E6C27A] transition-colors flex items-center justify-center gap-2.5 shadow-lg active:scale-95`}
                                >
                                    <MapPin className="w-4 h-4" />
                                    GET DIRECTIONS
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* SECTION 2: RSVP & WISHES */}
                    <div className={`absolute inset-0 pt-[14vh] pb-28 md:pb-24 flex flex-col items-center justify-center text-center px-6 md:px-10 transition-all duration-1000 ease-out ${activeIndex === 2 ? "opacity-100 translate-y-0 pointer-events-auto delay-200" : "opacity-0 translate-y-8 pointer-events-none"}`}>
                        <h3 className={`font-sans uppercase tracking-[0.2em] text-[10px] md:text-[12px] text-[#F4EFE6]/80 mb-1 font-bold mt-2 md:mt-0`}>
                            {eventType}
                        </h3>
                        <h2 className={`font-sans uppercase tracking-[0.2em] text-[32px] md:text-[40px] font-bold text-[#F4EFE6] mb-2 md:mb-3`}>
                            RSVP
                        </h2>
                        
                        <p className={`font-sans text-[12px] md:text-[13px] leading-relaxed text-[#F4EFE6]/90 max-w-[280px] md:max-w-xs mx-auto mb-5`}>
                            We would be thrilled to have you join us. Please let us know if you can make it.
                        </p>

                        <div className="w-full max-w-sm mb-5">
                            <RSVPForm weddingData={weddingData} />
                        </div>

                        <div className={`w-16 h-[1px] mx-auto mb-4 bg-[#F4EFE6]/30`}></div>

                        {eventContacts.length > 0 && (
                            <>
                                <p className={`font-sans uppercase tracking-[0.15em] text-[10px] md:text-[11px] text-[#E6C27A] mb-2 font-bold`}>
                                    CONTACT DETAILS
                                </p>
                                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 mb-4">
                                    {eventContacts.map((person) => (
                                        <a
                                            key={person.phone}
                                            href={`tel:+91${person.phone}`}
                                            className="inline-flex items-center gap-1.5 font-sans text-[11px] md:text-[12px] text-[#F4EFE6]/95 hover:text-[#E6C27A] transition-colors"
                                        >
                                            <Phone className="w-3 h-3 text-[#E6C27A]" />
                                            <span className="font-semibold">{person.name}</span>
                                            <span className="text-[#F4EFE6]/80">{person.phone}</span>
                                        </a>
                                    ))}
                                </div>
                            </>
                        )}

                        <p className={`font-sans uppercase tracking-[0.15em] text-[9px] md:text-[10px] text-[#F4EFE6]/80 mb-1.5 font-bold`}>
                            SHARE YOUR WARMEST WISHES
                        </p>
                        <a 
                            href={`https://wa.me/${weddingData?.contact?.whatsapp || ''}?text=${encodeURIComponent(`Heartfelt congratulations to ${hostName} on your ${eventType}! 🎉 Wishing you all the best...`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-sans uppercase text-[11px] md:text-[12px] font-bold text-[#F4EFE6] underline decoration-[1.5px] underline-offset-4 hover:text-[#E6C27A] transition-colors tracking-widest"
                        >
                            SEND YOUR MESSAGE HERE
                        </a>
                    </div>

                    {/* SECTION 3: TIMER & CLOSE */}
                    <div className={`absolute inset-0 pt-[15vh] pb-32 md:pb-24 flex flex-col items-center justify-center text-center px-6 md:px-10 transition-all duration-1000 ease-out ${activeIndex === 3 ? "opacity-100 translate-y-0 pointer-events-auto delay-200" : "opacity-0 translate-y-8 pointer-events-none"}`}>
                        <h3 className={`font-sans uppercase tracking-[0.2em] text-[10px] md:text-[12px] text-[#F4EFE6]/80 mb-2 font-bold`}>COUNTDOWN</h3>
                        <h2 className={`font-sans uppercase tracking-[0.15em] text-[28px] md:text-[36px] font-bold text-[#F4EFE6] mb-8`}>
                            {mainCelebration?.date || "December 19, 2026"}
                        </h2>

                        <div className="w-full max-w-sm mb-8">
                            <CountdownTimer targetDate={weddingData?.wedding?.date || mainCelebration?.date || "2026-12-19T19:00:00"} />
                        </div>

                        <p className={`font-sans text-[12px] md:text-[14px] leading-relaxed text-[#F4EFE6]/90 max-w-[280px] md:max-w-xs mx-auto mb-8`}>
                            {weddingData?.messages?.thankYou || `We can't wait to celebrate this special evening with ${hostName}!`}
                        </p>
                        
                        <h3 className={`font-script text-[50px] md:text-[60px] text-[#E6C27A] drop-shadow-sm`}>See you there</h3>

                        {/* HALF SEAL FOR CLOSING */}
                        <div className="absolute bottom-[-30px] md:bottom-[-40px] left-1/2 -translate-x-1/2 z-50">
                            <button
                                onClick={onClose}
                                className="relative flex items-center justify-center w-28 h-28 md:w-36 md:h-36 rounded-full group cursor-pointer hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
                            >
                                <div className="absolute inset-x-[-5%] inset-y-[-5%] -z-10 bg-[#BF953F] rounded-full mix-blend-screen animate-royal-glow" />
                                <div className="absolute inset-[-30px] md:inset-[-40px] -z-10 border border-[#BF953F]/20 rounded-full pointer-events-none" />
                                <img
                                    src="/assets/images/seal.png"
                                    alt="Close Envelope"
                                    className="w-full h-full object-contain pointer-events-none drop-shadow-md z-10 relative"
                                />
                                <div className="absolute inset-[-25px] md:inset-[-30px] z-0 pointer-events-none transition-opacity duration-1000 opacity-70 group-hover:opacity-100">
                                    <svg viewBox="0 0 200 200" className="w-full h-full animate-spin-slow origin-center overflow-visible">
                                        <path id="closeCirclePath" d="M 100, 100 m -85, 0 a 85,85 0 1,1 170,0 a 85,85 0 1,1 -170,0" fill="none" />
                                        <text className={`text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] pointer-events-none fill-[#F4EFE6]`}>
                                            <textPath href="#closeCirclePath" startOffset="25%" textAnchor="middle">
                                                • Press here to reset •
                                            </textPath>
                                            <textPath href="#closeCirclePath" startOffset="75%" textAnchor="middle">
                                                • Press here to reset •
                                            </textPath>
                                        </text>
                                    </svg>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* NAVIGATION BUTTON */}
                    {isOpen && (
                        <div className="absolute bottom-8 left-0 w-full z-50 flex justify-center pointer-events-none">
                            <div className={`transition-all duration-700 flex flex-col items-center ${activeIndex === totalSections - 1 || !isUnfolded ? 'opacity-0 translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0 pointer-events-auto'}`}>
                                <button
                                    onClick={scrollToNext}
                                    className={`flex flex-row items-center justify-center group backdrop-blur-md px-5 py-2.5 rounded-full shadow-lg transition-all active:scale-95 bg-[#E6C27A] cursor-pointer select-none mb-2`}
                                    style={{ touchAction: "manipulation", WebkitTapHighlightColor: "transparent" }}
                                >
                                    <span className={`text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold text-[#6B0D1E] pointer-events-none flex items-center gap-2`}>
                                        <ChevronDown className={`w-3 h-3 animate-bounce text-[#6B0D1E] pointer-events-none`} strokeWidth={2.5} />
                                        <span>{activeIndex === 0 ? "Tap to Read" : "Tap for More"}</span>
                                        <ChevronDown className={`w-3 h-3 animate-bounce text-[#6B0D1E] pointer-events-none`} strokeWidth={2.5} />
                                    </span>
                                </button>
                                <span className={`text-[8px] md:text-[10px] uppercase font-sans tracking-[0.2em] opacity-80 text-[#F4EFE6] pointer-events-none`}>
                                    Or swipe to explore
                                </span>
                            </div>
                        </div>
                    )}
                </div>

                {/* SCROLL TRACKS */}
                <div className="w-full -mt-[90dvh] pointer-events-none">
                    <div className="w-full h-[90dvh] snap-start snap-always" />
                    <div className="w-full h-[90dvh] snap-start snap-always" />
                    <div className="w-full h-[90dvh] snap-start snap-always" />
                    <div className="w-full h-[90dvh] snap-start snap-always" />
                </div>

            </div>
        </div>
    );
}