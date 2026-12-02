"use client";

import React, { useState, useEffect } from 'react';

export default function RSVPForm({ weddingData }: { weddingData: any }) {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState('yes');
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Please enter your name.");
      return;
    }

    const hostName =
      weddingData?.person?.name ||
      `${weddingData?.couple?.bride?.name?.split(' ')[0] || 'Shivani'} & ${weddingData?.couple?.groom?.name?.split(' ')[0] || 'Swapnil'}`;
    const eventType = weddingData?.eventType || "Reception Ceremony";

    let message = "";
    if (attendance === "yes") {
      message = `Hi! I'm delighted to confirm my presence for ${hostName}'s ${eventType}. 🎉\nWarm regards,\n${name}`;
    } else {
      message = `Hi! Thank you so much for the invitation. Unfortunately, I won't be able to attend ${hostName}'s ${eventType}.\nWith best wishes,\n${name}`;
    }

    const phoneNumber = (weddingData?.contact?.whatsapp || "917838129501").replace(/\D/g, "");
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    setWhatsappUrl(url);
    setCountdown(3);
    setIsRedirecting(true);
  };

  useEffect(() => {
    if (!isRedirecting || !whatsappUrl) return;

    const timer = setTimeout(() => {
      if (countdown > 1) {
        setCountdown((prev) => prev - 1);
      } else {
        const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        if (!popup || popup.closed || typeof popup.closed === 'undefined') {
          window.location.assign(whatsappUrl);
        }
        setIsRedirecting(false);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [isRedirecting, countdown, whatsappUrl]);

  return (
    <div className="w-full max-w-sm mx-auto p-5 md:p-6 bg-[#F4EFE6] rounded-xl shadow-xl relative overflow-hidden">
      {isRedirecting && (
        <div className="absolute inset-0 z-50 bg-[#F4EFE6]/95 flex flex-col items-center justify-center p-5 text-center transition-all duration-500 backdrop-blur-sm">
          <div className="w-10 h-10 rounded-full border-4 border-[#9c2b2e]/30 border-t-[#9c2b2e] animate-spin mb-4"></div>
          <h3 className="font-sans text-[#9c2b2e] text-lg font-bold mb-2 uppercase tracking-wider">Sending RSVP...</h3>
          <p className="font-sans text-[#9c2b2e]/80 text-xs mb-5">Redirecting to WhatsApp in <span className="font-bold text-[#9c2b2e] text-sm">{countdown}</span>...</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsRedirecting(false)}
            className="px-5 py-2 rounded-full text-[9px] uppercase tracking-[0.2em] font-bold bg-[#9c2b2e] text-[#F4EFE6] hover:bg-[#802225] transition-colors shadow-md"
          >
            Open WhatsApp Now
          </a>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 text-left">
        <div>
          <label className="block text-[9px] md:text-[10px] font-sans tracking-[0.2em] uppercase mb-1.5 text-[#9c2b2e] font-bold">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-white border border-[#9c2b2e]/20 rounded-md px-3 py-2.5 text-[#9c2b2e] placeholder-[#9c2b2e]/40 focus:outline-none focus:ring-1 focus:ring-[#9c2b2e] transition-all font-sans text-xs md:text-sm font-bold shadow-sm"
            placeholder="YOUR FULL NAME"
          />
        </div>
        <div>
          <label className="block text-[9px] md:text-[10px] font-sans tracking-[0.2em] uppercase mb-1.5 text-[#9c2b2e] font-bold">Will you attend?</label>
          <div className="relative">
            <select
              value={attendance}
              onChange={(e) => setAttendance(e.target.value)}
              className="w-full bg-white border border-[#9c2b2e]/20 rounded-md px-3 py-2.5 text-[#9c2b2e] focus:outline-none focus:ring-1 focus:ring-[#9c2b2e] transition-all appearance-none font-sans text-xs md:text-sm font-bold uppercase shadow-sm"
            >
              <option value="yes">JOYFULLY ACCEPT</option>
              <option value="no">REGRETFULLY DECLINE</option>
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
              <svg className="w-3.5 h-3.5 text-[#9c2b2e]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>
        <button
          type="submit"
          className="w-full mt-2 bg-[#701618] text-[#F4EFE6] hover:bg-[#520f11] rounded-md py-3 uppercase tracking-[0.15em] font-bold text-[10px] md:text-[11px] transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
          <span>SEND RSVP</span>
        </button>
      </form>
    </div>
  );
}
