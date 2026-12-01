// invitation-experience.tsx (updated)
"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Letter from "./Letter";
import BalloonLayer from "./BalloonLayer"; // Import the new component

export default function InvitationExperience({ weddingData }: { weddingData?: any }) {
  const [stage, setStage] = useState<
    "sealed" | "zoomed" | "opened" | "closing_letter" | "closing_flap"
  >("sealed");
  // New state to trigger the balloon animation
  const [startBalloons, setStartBalloons] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const ZOOM_SCALE = 1.05;

  const handleSealClick = (e?: React.SyntheticEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault(); // Prevents duplicate events on mobile
    }
    if (stage === "sealed") {
      setStage("zoomed");
      // Trigger balloons when the seal is clicked/stage changes
      setStartBalloons(true);
      // After zooming, automatically proceed to open after a delay
      setTimeout(() => {
        setStage("opened");
      }, 1500);
    }
  };

  const handleClose = () => {
    if (stage === "opened") {
      setStage("closing_letter");
      // Reset balloons when closing (ready for next tap to relive)
      setStartBalloons(false);
      // Wait for letter to drop into envelope
      setTimeout(() => {
        setStage("closing_flap");
        // Wait for flap to close
        setTimeout(() => {
          setStage("sealed");
        }, 1500);
      }, 1500);
    }
  };

  const isZoomed = stage !== "sealed";
  const isFlapOpen = stage === "opened" || stage === "closing_letter";
  const areFoldsDown = stage === "opened" || stage === "closing_letter";
  const isLetterVisible = stage === "opened";
  const isSealHidden = stage === "opened" || stage === "closing_letter" || stage === "closing_flap";

  return (
    <>
      <div
        className="relative w-full h-dvh overflow-hidden bg-stone-900 select-none flex items-end justify-center"
        ref={containerRef}
      >

        {/* SCENIC FULL SCREEN BACKGROUND */}
        <div
          className="absolute inset-0 pointer-events-none origin-bottom overflow-hidden shadow-2xl transition-transform duration-1500 ease-[cubic-bezier(0.25,1,0.5,1)]"
          style={{
            transform: `scale(${isZoomed ? ZOOM_SCALE : 1}) translateY(${isLetterVisible ? "2%" : "0%"})`
          }}
        >
          {/* GOLD GRADIENT BORDER BASE */}
          <div className="absolute inset-0 bg-linear-to-br from-[#BF953F] via-[#FCF6BA] to-[#AA771C]" />

          {/* INNER CREAM GRADIENT LAYER */}
          <div className="absolute inset-[6px] md:inset-3 bg-linear-to-b from-[#F1EEE5] via-[#E5DDCC] to-[#bfa375] shadow-inner overflow-hidden">

            {/* PAPER TEXTURE OVERLAY */}
            <Image
              src="/assets/images/paper-texture.png"
              alt="Paper Texture"
              fill
              sizes="100vw"
              className="object-cover opacity-40 mix-blend-multiply pointer-events-none"
              priority
            />

            {/* --- BACK/MID BALLOON LAYERS (z-5 stacking context) --- */}
            {/* Placed inside the cream layer, but behind other scenic elements */}
            <div className="absolute inset-0 pointer-events-none w-full h-full" style={{ zIndex: 5 }}>
              <BalloonLayer isTriggered={startBalloons} />
            </div>

            {/* HEADER TEXT ABOVE ENVELOPE */}
            <div className="absolute top-[22dvh] md:top-[25dvh] left-1/2 -translate-x-1/2 w-full flex flex-col items-center gap-4 text-center z-10 pointer-events-none">
              <div className="flex flex-col items-center gap-3 transition-opacity duration-1000 ease-out mt-12 md:mt-0">
                <p className="text-[#9c2b2e] font-sans text-[10px] md:text-xs tracking-[0.2em] font-medium uppercase">
                  You are invited to
                </p>
                <div className="relative w-[95%] max-w-[320px] md:max-w-[380px] flex justify-center items-center mix-blend-multiply my-4 md:my-6">
                  <img src="/assets/images/top-event.svg" alt="Birthday Celebration" className="w-full h-auto object-contain" />
                </div>
              </div>
            </div>

            {/* TOP RED RIBBON */}
            <div className="absolute top-6 md:top-10 left-0 w-full h-40 md:h-56 z-20 pointer-events-none mix-blend-multiply opacity-95 drop-shadow-sm">
              <Image
                src="/assets/images/red_ribbon_bottom.webp"
                alt="Top Red Ribbon"
                fill
                sizes="100vw"
                className="object-contain object-center scale-[1.15]"
                priority
              />
            </div>

            {/* BOTTOM ORNAMENT */}
            <div className="absolute bottom-0 left-0 w-full aspect-200/60 text-stone-300 rotate-180 pointer-events-none">
              <Image
                src="/assets/images/bottom-ornament.svg"
                alt="Bottom Ornament"
                fill
                sizes="100vw"
                className="object-contain object-top opacity-80"
              />
            </div>
          </div>
        </div>

        {/* ENVELOPE / SCENE CONTAINER */}
        <div
          className="relative z-10 w-full max-w-2xl px-4 pb-12 flex flex-col items-center justify-end origin-bottom transition-transform duration-1500 ease-[cubic-bezier(0.25,1,0.5,1)]"
          style={{
            transform: `scale(${isZoomed ? ZOOM_SCALE : 1}) translateY(${isZoomed ? "15%" : "0%"})`
          }}
        >
          {/* The Envelope */}
          <div className="relative w-full aspect-4/3 max-h-[60vh] mx-auto mt-auto perspective-1000">

            {/* Inner Envelope BG (Darker) */}
            <div
              className="absolute inset-x-0 bottom-0 top-[20%] bg-[#d1cbbd] drop-shadow-inner border border-black/10 rounded-b-md transition-all duration-1500 ease-[cubic-bezier(0.25,1,0.5,1)]"
              style={{
                transform: `translateY(${areFoldsDown ? "50vh" : "0%"})`,
                opacity: areFoldsDown ? 0 : 1,
                transitionDelay: stage === "opened" ? '1500ms' : '0ms'
              }}
            />

            {/* THE LETTER CLIP WRAPPER */}
            <div
              className="absolute inset-x-0 top-[20%] bottom-0 z-10 pointer-events-none"
              style={{ clipPath: "polygon(-50% -500%, 150% -500%, 150% 100%, -50% 100%)" }}
            >
              <Letter
                isOpen={stage === "opened"}
                onClose={handleClose}
                weddingData={weddingData}
                className="absolute bottom-2 left-1/2 -translate-x-1/2 transition-all duration-1500 ease-[cubic-bezier(0.25,1,0.5,1)]"
              />
            </div>

            {/* LOWER ENVELOPE FOLDS (Front) -> Covers letter */}
            <div
              className="absolute inset-x-0 bottom-0 top-[20%] z-20 pointer-events-none transition-all duration-1500 ease-[cubic-bezier(0.25,1,0.5,1)]"
              style={{
                transform: `translateY(${areFoldsDown ? "50vh" : "0%"})`,
                opacity: areFoldsDown ? 0 : 1,
                transitionDelay: stage === "opened" ? '1500ms' : '0ms'
              }}
            >
              <svg viewBox="0 0 800 500" className="w-full h-full preserve-3d" preserveAspectRatio="none">
                <filter id="drop-shadow">
                  <feDropShadow dx="0" dy="-4" stdDeviation="6" floodColor="#000000" floodOpacity="0.15" />
                </filter>
                <filter id="inner-shadow">
                  <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#000000" floodOpacity="0.1" />
                </filter>
                {/* Left Flap */}
                <path d="M 0 0 L 380 260 L 0 500 Z" fill="#e8dfcd" stroke="#d5ccba" strokeWidth="2" />
                {/* Right Flap */}
                <path d="M 800 0 L 420 260 L 800 500 Z" fill="#e8dfcd" stroke="#d5ccba" strokeWidth="2" />
                {/* Bottom Flap */}
                <path d="M 0 500 L 400 230 L 800 500 Z" fill="#f4ece1" stroke="#d5ccba" strokeWidth="1.5" filter="url(#drop-shadow)" />
              </svg>
            </div>

            {/* TOP FLAP Z-INDEX LAYER - Switches slowly behind letter when open */}
            <div
              className="absolute inset-x-0 top-[20%] bottom-[20%] pointer-events-none"
              style={{
                zIndex: stage === "opened" ? 5 : 30, // 30 is above folds, 5 is below letter layer
              }}
            >
              {/* TOP FLAP Y-TRANSLATOR - Slides down after delay */}
              <div
                className="w-full h-full transition-all duration-1500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                style={{
                  transform: `translateY(${areFoldsDown ? "50vh" : "0%"})`,
                  opacity: areFoldsDown ? 0 : 1,
                  transitionDelay: stage === "opened" ? '1500ms' : '0ms'
                }}
              >
                {/* TOP FLAP ROTATOR - Flips open immediately */}
                <div
                  className="w-full h-full origin-top transition-transform duration-1200 ease-in-out"
                  style={{
                    transform: `rotateX(${isFlapOpen ? 180 : 0}deg)`
                  }}
                >
                  <svg viewBox="0 0 800 400" className="w-full h-full drop-shadow-xl" preserveAspectRatio="none">
                    <path d="M 0 0 L 400 320 L 800 0 Z" fill="#f0e9dd" stroke="#d5ccba" strokeWidth="2" />
                  </svg>
                </div>
              </div>
            </div>

            {/* SEAL AND CALL TO ACTION OVERLAY */}
            <div
              className={`absolute left-1/2 top-[60%] z-40 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-700 ease-out ${isSealHidden ? "opacity-0 scale-75 blur-sm pointer-events-none" : "opacity-100 scale-100 blur-none"
                }`}
            >
              <button
                onClick={handleSealClick}
                onTouchEnd={handleSealClick}
                className={`relative flex items-center justify-center cursor-pointer w-35 h-35 md:w-40 md:h-40 rounded-full group outline-none focus-visible:ring-4 focus-visible:ring-[#BF953F]/20 ${isSealHidden ? 'pointer-events-none' : 'pointer-events-auto'}`}
                style={{ WebkitTapHighlightColor: "transparent" }}
              >
                {/* Minimal Royal Aura */}
                {stage === "sealed" && (
                  <div className="absolute inset-x-[-15%] inset-y-[-15%] -z-10 bg-[#BF953F] rounded-full mix-blend-screen animate-royal-glow" />
                )}

                {/* Wax Seal Image Container */}
                <div className="w-full h-full relative z-10 overflow-hidden rounded-full transition-all duration-700 ease-out group-hover:scale-[1.03] group-active:scale-95 flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
                  <Image
                    src="/assets/images/seal.png"
                    alt="Wax Seal"
                    fill
                    sizes="(max-width: 768px) 120px, 144px"
                    className="object-contain drop-shadow-md pointer-events-none"
                    priority
                  />

                  {/* Ghostly Glint Effect */}
                  <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden rounded-full">
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/15 to-transparent w-[50%] animate-glint" />
                  </div>
                </div>

                {/* Subtle outer gold ring */}
                {stage === "sealed" && (
                  <div className="absolute inset-0 -z-5 rounded-full border border-[#BF953F]/20 pointer-events-none transition-all duration-1000 scale-100" />
                )}
              </button>

              {/* Circular Instruction Text */}
              <div
                className={`absolute inset-0  z-0 pointer-events-none transition-opacity duration-1000 ${stage === "sealed" ? "opacity-100 delay-1000" : "opacity-0"
                  }`}
              >
                <svg viewBox="0 0 200 200" className="w-full h-full animate-spin-slow origin-center overflow-visible">
                  <path
                    id="circlePath"
                    d="M 100, 100 m -85, 0 a 85,85 0 1,1 170,0 a 85,85 0 1,1 -170,0"
                    fill="none"
                  />
                  <text className="fill-stone-500/60 text-xs font-bold uppercase tracking-[0.2em] pointer-events-none">
                    <textPath href="#circlePath" startOffset="25%" textAnchor="middle">
                      • Tap here to open •
                    </textPath>
                    <textPath href="#circlePath" startOffset="75%" textAnchor="middle">
                      • Tap here to open •
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>

          </div>
        </div>

        {/* --- LATE FRONT BALLOON BURST (z-100 stacking context) --- */}
        {/* Placed at the top level so it's in front of everything, delayed to appear after envelope opens */}
        <div className="absolute inset-0 pointer-events-none w-full h-full" style={{ zIndex: 100 }}>
          <BalloonLayer isTriggered={startBalloons} count={5} delayOffset={2.5} />
        </div>
      </div>
    </>
  );
}