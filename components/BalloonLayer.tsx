"use client";

import React, { useMemo, useEffect, useState } from "react";

// Metallic themes based on user reference
const BALLOON_THEMES = [
    {
        base: '#cc992b',
        highlight: '#fceaa5',
        shadow: '#7e5414',
    },
    {
        base: '#eedbc8',
        highlight: '#ffffff',
        shadow: '#c5a794',
    }
];

interface BalloonLayerProps {
    isTriggered: boolean;
    count?: number;
    delayOffset?: number;
}

export default function BalloonLayer({ isTriggered, count = 45, delayOffset = 0 }: BalloonLayerProps) {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Generate a burst of balloons once using useMemo
    const balloons = useMemo(() => {
        const generatedBalloons = [];
        for (let i = 0; i < count; i++) {
            // 1. Randomize Color Theme
            const theme = BALLOON_THEMES[Math.floor(Math.random() * BALLOON_THEMES.length)];

            // 2. Randomize Scale (Depth)
            // Scale ranges from 0.4 (small/far) to 1.3 (large/close)
            const scale = Math.random() * 0.9 + 0.4;

            // 3. Layering & Blur based on size
            const zIndex = Math.floor(scale * 100);
            let blur = 0;
            if (scale < 0.6) {
                blur = 3; // Furthest back, very blurry
            } else if (scale < 0.8) {
                blur = 1.5; // Mid-ground, slightly blurry
            }
            // > 0.8 is foreground, sharp.

            // 4. Randomize Position & Timing
            const leftPosition = Math.random() * 100; // 0% to 100% of screen width
            const floatDuration = Math.random() * 1.5 + 1.5; // Takes 1.5s to 3s to reach top
            const swayDuration = Math.random() * 1.5 + 1.5; // Sway speed
            const delay = (Math.random() * 0.5) + delayOffset; // Delays start up to 0.5s + base delay

            generatedBalloons.push({
                id: `balloon-${i}`,
                colorTheme: theme,
                scale,
                zIndex,
                blur,
                leftPosition,
                floatDuration,
                swayDuration,
                delay,
            });
        }
        return generatedBalloons.sort(() => Math.random() - 0.5);
    }, []);

    if (!isMounted) return null;

    return (
        <>
            <style>{`
                .balloon-container {
                    position: absolute;
                    bottom: -150px;
                    will-change: transform;
                }
                .imessage-balloon {
                    width: 60px;
                    height: 80px;
                    position: relative;
                    border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
                    background: radial-gradient(circle at 65% 25%, var(--b-highlight) 5%, var(--b-base) 45%, var(--b-shadow) 100%);
                    box-shadow: inset -5px -5px 15px var(--b-shadow), 
                                inset 5px 5px 15px rgba(255,255,255,0.4),
                                0 0 10px var(--b-base); /* Optimized glow */
                    will-change: transform;
                }
                .imessage-balloon::after {
                    content: '';
                    position: absolute;
                    bottom: -8px;
                    left: 50%;
                    transform: translateX(-50%);
                    border-left: 6px solid transparent;
                    border-right: 6px solid transparent;
                    border-bottom: 12px solid var(--b-shadow);
                    border-radius: 2px;
                }
                @keyframes floatUpBalloons {
                    0% {
                        transform: translateY(0) scale(var(--b-scale));
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(-130vh) scale(var(--b-scale));
                        opacity: 1;
                    }
                }
                @keyframes swayBalloons {
                    0% { transform: translateX(-20px); }
                    100% { transform: translateX(20px); }
                }
            `}</style>
            <div className="absolute inset-0 pointer-events-none w-full h-full overflow-hidden" style={{ perspective: "1000px" }}>
                {balloons.map((balloon) => (
                    <div
                        key={balloon.id}
                        className="balloon-container"
                        style={{
                            '--b-scale': balloon.scale,
                            left: `${balloon.leftPosition}%`,
                            zIndex: balloon.zIndex,
                            filter: balloon.blur > 0 ? `blur(${balloon.blur}px)` : 'none',
                            transform: `translateY(0) scale(${balloon.scale})`,
                            animation: isTriggered
                                ? `floatUpBalloons ${balloon.floatDuration}s ${balloon.delay}s ease-in forwards`
                                : 'none',
                        } as React.CSSProperties}
                    >
                        <div
                            className="imessage-balloon"
                            style={{
                                '--b-base': balloon.colorTheme.base,
                                '--b-highlight': balloon.colorTheme.highlight,
                                '--b-shadow': balloon.colorTheme.shadow,
                                transform: "translateX(0)",
                                animation: isTriggered
                                    ? `swayBalloons ${balloon.swayDuration}s ${balloon.delay}s infinite ease-in-out alternate`
                                    : 'none',
                            } as React.CSSProperties}
                        />
                    </div>
                ))}
            </div>
        </>
    );
}