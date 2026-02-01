"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
    opacity: number;
    velocityX: number;
    velocityY: number;
    life: number;
    maxLife: number;
    color: string;
}

const PARTICLE_COLORS = [
    "rgba(255, 255, 255, 0.9)",      // White
    "rgba(240, 255, 240, 0.85)",     // Very light green
    "rgba(34, 197, 94, 0.7)",        // Light green
    "rgba(21, 128, 61, 0.6)",        // Dark green
    "rgba(220, 255, 220, 0.8)",      // Pale green
];

export default function CustomCursor() {
    const [isHovered, setIsHovered] = useState(false);
    const [particles, setParticles] = useState<Particle[]>([]);
    const [isMoving, setIsMoving] = useState(false);
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);
    const lastPos = useRef({ x: -100, y: -100 });
    const particleId = useRef(0);
    const moveTimeout = useRef<NodeJS.Timeout | null>(null);
    const animationFrame = useRef<number | null>(null);

    // Spring config for smooth cursor following
    const springConfig = { damping: 25, stiffness: 500 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    // Trail spring - slower following for trail effect
    const trailConfig = { damping: 35, stiffness: 200 };
    const trailXSpring = useSpring(cursorX, trailConfig);
    const trailYSpring = useSpring(cursorY, trailConfig);

    // Create floating particle
    const createParticle = useCallback((x: number, y: number, velocityMultiplier: number = 1) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = (Math.random() * 1.5 + 0.5) * velocityMultiplier;
        const color = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];

        return {
            id: particleId.current++,
            x,
            y,
            size: Math.random() * 4 + 2,
            opacity: Math.random() * 0.5 + 0.3,
            velocityX: Math.cos(angle) * speed,
            velocityY: Math.sin(angle) * speed - 0.5, // Slight upward bias for "antigravity"
            life: 0,
            maxLife: Math.random() * 40 + 30, // 30-70 frames
            color,
        };
    }, []);

    // Update particles animation loop
    useEffect(() => {
        const updateParticles = () => {
            setParticles(prev =>
                prev
                    .map(p => ({
                        ...p,
                        x: p.x + p.velocityX,
                        y: p.y + p.velocityY - 0.15, // Antigravity effect - float upward
                        velocityX: p.velocityX * 0.98, // Slow down
                        velocityY: p.velocityY * 0.98,
                        life: p.life + 1,
                        opacity: p.opacity * (1 - p.life / p.maxLife),
                    }))
                    .filter(p => p.life < p.maxLife && p.opacity > 0.01)
            );
            animationFrame.current = requestAnimationFrame(updateParticles);
        };

        animationFrame.current = requestAnimationFrame(updateParticles);
        return () => {
            if (animationFrame.current) {
                cancelAnimationFrame(animationFrame.current);
            }
        };
    }, []);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);

            // Calculate movement delta
            const deltaX = e.clientX - lastPos.current.x;
            const deltaY = e.clientY - lastPos.current.y;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

            // Spawn particles based on movement (30% effect - fewer particles)
            if (distance > 8) {
                setIsMoving(true);

                // Clear existing timeout
                if (moveTimeout.current) {
                    clearTimeout(moveTimeout.current);
                }
                moveTimeout.current = setTimeout(() => setIsMoving(false), 100);

                // Spawn 1-2 particles (reduced from more for 30% effect)
                const particleCount = Math.min(Math.floor(distance / 15) + 1, 2);
                const newParticles: Particle[] = [];

                for (let i = 0; i < particleCount; i++) {
                    // Spawn at slightly randomized position along movement path
                    const t = Math.random();
                    const spawnX = lastPos.current.x + deltaX * t + (Math.random() - 0.5) * 10;
                    const spawnY = lastPos.current.y + deltaY * t + (Math.random() - 0.5) * 10;
                    newParticles.push(createParticle(spawnX, spawnY, 0.8));
                }

                setParticles(prev => [...prev.slice(-25), ...newParticles]); // Limit total particles
                lastPos.current = { x: e.clientX, y: e.clientY };
            }
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (
                target.tagName === "BUTTON" ||
                target.tagName === "A" ||
                target.closest("button") ||
                target.closest("a") ||
                target.closest("[role='button']")
            ) {
                setIsHovered(true);
                // Burst of particles on hover (subtle)
                const rect = target.getBoundingClientRect?.() || { left: e.clientX, top: e.clientY };
                for (let i = 0; i < 3; i++) {
                    setParticles(prev => [...prev, createParticle(e.clientX, e.clientY, 1.2)]);
                }
            } else {
                setIsHovered(false);
            }
        };

        window.addEventListener("mousemove", moveCursor);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", moveCursor);
            window.removeEventListener("mouseover", handleMouseOver);
            if (moveTimeout.current) {
                clearTimeout(moveTimeout.current);
            }
        };
    }, [cursorX, cursorY, createParticle]);

    return (
        <>
            {/* Floating Particles */}
            <div className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden">
                <AnimatePresence>
                    {particles.map((particle) => (
                        <motion.div
                            key={particle.id}
                            initial={{ scale: 0, opacity: particle.opacity }}
                            animate={{ scale: 1, opacity: particle.opacity }}
                            exit={{ scale: 0, opacity: 0 }}
                            className="absolute rounded-full"
                            style={{
                                left: particle.x,
                                top: particle.y,
                                width: particle.size,
                                height: particle.size,
                                backgroundColor: particle.color,
                                boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
                                transform: 'translate(-50%, -50%)',
                            }}
                        />
                    ))}
                </AnimatePresence>
            </div>

            {/* Trail Ring - follows slower */}
            <motion.div
                className="fixed top-0 left-0 w-12 h-12 rounded-full pointer-events-none z-[9998]"
                style={{
                    x: trailXSpring,
                    y: trailYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                    border: '1px solid rgba(34, 197, 94, 0.2)',
                    background: isMoving
                        ? 'radial-gradient(circle, rgba(34, 197, 94, 0.05) 0%, transparent 70%)'
                        : 'transparent',
                }}
            />

            {/* Main Cursor Ring */}
            <motion.div
                className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] flex items-center justify-center"
                style={{
                    x: cursorXSpring,
                    y: cursorYSpring,
                    translateX: '-50%',
                    translateY: '-50%',
                    width: isHovered ? 48 : 32,
                    height: isHovered ? 48 : 32,
                    border: isHovered ? '2px solid #22c55e' : '2px solid #15803d',
                    backgroundColor: isHovered
                        ? 'rgba(34, 197, 94, 0.15)'
                        : 'rgba(255, 255, 255, 0.1)',
                    boxShadow: isHovered
                        ? '0 0 20px rgba(34, 197, 94, 0.3), inset 0 0 10px rgba(34, 197, 94, 0.1)'
                        : '0 0 10px rgba(21, 128, 61, 0.2)',
                    transition: 'width 0.2s ease, height 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
                }}
            >
                {/* Center Dot */}
                <motion.div
                    className="rounded-full"
                    style={{
                        width: isHovered ? 0 : 4,
                        height: isHovered ? 0 : 4,
                        backgroundColor: '#15803d',
                        opacity: isHovered ? 0 : 1,
                        transition: 'all 0.2s ease',
                    }}
                />
            </motion.div>

            {/* Glow effect when hovering */}
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="fixed top-0 left-0 w-16 h-16 rounded-full pointer-events-none z-[9997]"
                        style={{
                            x: cursorXSpring,
                            y: cursorYSpring,
                            translateX: '-50%',
                            translateY: '-50%',
                            background: 'radial-gradient(circle, rgba(34, 197, 94, 0.2) 0%, transparent 70%)',
                        }}
                    />
                )}
            </AnimatePresence>
        </>
    );
}
