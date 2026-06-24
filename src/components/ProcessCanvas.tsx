'use client';

import React, { useEffect, useRef } from 'react';

interface ProcessCanvasProps {
    progress: number; // 0 to 1
}

export default function ProcessCanvas({ progress }: ProcessCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const progressRef = useRef(progress);

    useEffect(() => {
        progressRef.current = progress;
    }, [progress]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId: number;
        let width = (canvas.width = canvas.offsetWidth * window.devicePixelRatio);
        let height = (canvas.height = canvas.offsetHeight * window.devicePixelRatio);

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
            height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
        };
        window.addEventListener('resize', handleResize);

        // Particle configuration (optimized count for 60fps plexus check)
        const numParticles = 220;
        const particles: Array<{
            x: number; y: number; z: number;
            color: string;
        }> = [];

        for (let i = 0; i < numParticles; i++) {
            particles.push({
                x: 0, y: 0, z: 0,
                color: i % 2 === 0 ? '#6366f1' : '#d946ef',
            });
        }

        let angleX = 0;
        let angleY = 0;

        const render = () => {
            ctx.clearRect(0, 0, width, height);

            const prog = progressRef.current;
            const cx = width / 2;
            const cy = height / 2;
            const size = Math.min(width, height) * 0.35;

            // Slowly rotate coordinates
            angleX += 0.003;
            angleY += 0.005;

            // 1. Draw 3D Gyroscope Orbital Rings (Adds immense high-tech depth)
            if (prog < 0.8) {
                // Ring A
                ctx.strokeStyle = 'rgba(99, 102, 241, 0.15)';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                const ringPoints = 72;
                for (let i = 0; i <= ringPoints; i++) {
                    const angle = (i / ringPoints) * Math.PI * 2;
                    const rx = size * 0.55 * Math.cos(angle);
                    const ry = 0;
                    const rz = size * 0.55 * Math.sin(angle);
                    
                    let rx1 = rx * Math.cos(angleY * 0.5) - rz * Math.sin(angleY * 0.5);
                    let rz1 = rx * Math.sin(angleY * 0.5) + rz * Math.cos(angleY * 0.5);
                    let ry2 = ry * Math.cos(angleX * 0.5) - rz1 * Math.sin(angleX * 0.5);
                    let rz2 = ry * Math.sin(angleX * 0.5) + rz1 * Math.cos(angleX * 0.5);
                    
                    const scale = 800 / (800 + rz2);
                    const px = cx + rx1 * scale;
                    const py = cy + ry2 * scale;
                    if (i === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.stroke();

                // Ring B (Orthogonal)
                ctx.strokeStyle = 'rgba(217, 70, 239, 0.12)';
                ctx.beginPath();
                for (let i = 0; i <= ringPoints; i++) {
                    const angle = (i / ringPoints) * Math.PI * 2;
                    const rx = 0;
                    const ry = size * 0.55 * Math.cos(angle);
                    const rz = size * 0.55 * Math.sin(angle);
                    
                    let rx1 = rx * Math.cos(angleY * 0.7) - rz * Math.sin(angleY * 0.7);
                    let rz1 = rx * Math.sin(angleY * 0.7) + rz * Math.cos(angleY * 0.7);
                    let ry2 = ry * Math.cos(angleX * 0.7) - rz1 * Math.sin(angleX * 0.7);
                    let rz2 = ry * Math.sin(angleX * 0.7) + rz1 * Math.cos(angleX * 0.7);
                    
                    const scale = 800 / (800 + rz2);
                    const px = cx + rx1 * scale;
                    const py = cy + ry2 * scale;
                    if (i === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.stroke();
            }

            // 2. Compute particle morph coordinates
            particles.forEach((p, idx) => {
                let targetX = 0;
                let targetY = 0;
                let targetZ = 0;

                if (prog < 0.25) {
                    // Phase 1 -> 2: Small dense orb expanding
                    const t = prog / 0.25;
                    const r = size * (0.15 + t * 0.3); 
                    const theta = (idx / numParticles) * Math.PI * 2 * 8;
                    const phi = Math.acos((idx / numParticles) * 2 - 1);
                    targetX = r * Math.sin(phi) * Math.cos(theta);
                    targetY = r * Math.sin(phi) * Math.sin(theta);
                    targetZ = r * Math.cos(phi);
                } else if (prog < 0.5) {
                    // Phase 2 -> 3: Expanding orb turning into Wireframe Cube
                    const t = (prog - 0.25) / 0.25;
                    
                    // Sphere target
                    const r = size * 0.45;
                    const theta = (idx / numParticles) * Math.PI * 2 * 8;
                    const phi = Math.acos((idx / numParticles) * 2 - 1);
                    const sx = r * Math.sin(phi) * Math.cos(theta);
                    const sy = r * Math.sin(phi) * Math.sin(theta);
                    const sz = r * Math.cos(phi);

                    // Cube target
                    const side = idx % 3;
                    const val1 = (((idx * 17) % 100) / 100 - 0.5) * r * 1.5;
                    const val2 = (((idx * 31) % 100) / 100 - 0.5) * r * 1.5;
                    const edge = idx % 2 === 0 ? r * 0.75 : -r * 0.75;

                    let cx_t = 0, cy_t = 0, cz_t = 0;
                    if (side === 0) {
                        cx_t = edge; cy_t = val1; cz_t = val2;
                    } else if (side === 1) {
                        cx_t = val1; cy_t = edge; cz_t = val2;
                    } else {
                        cx_t = val1; cy_t = val2; cz_t = edge;
                    }

                    targetX = sx * (1 - t) + cx_t * t;
                    targetY = sy * (1 - t) + cy_t * t;
                    targetZ = sz * (1 - t) + cz_t * t;
                } else if (prog < 0.75) {
                    // Phase 3 -> 4: Wireframe Cube to UI Card structure
                    const t = (prog - 0.5) / 0.25;

                    const r = size * 0.45;
                    const side = idx % 3;
                    const val1 = (((idx * 17) % 100) / 100 - 0.5) * r * 1.5;
                    const val2 = (((idx * 31) % 100) / 100 - 0.5) * r * 1.5;
                    const edge = idx % 2 === 0 ? r * 0.75 : -r * 0.75;

                    let cx_t = 0, cy_t = 0, cz_t = 0;
                    if (side === 0) {
                        cx_t = edge; cy_t = val1; cz_t = val2;
                    } else if (side === 1) {
                        cx_t = val1; cy_t = edge; cz_t = val2;
                    } else {
                        cx_t = val1; cy_t = val2; cz_t = edge;
                    }

                    const rows = 12;
                    const cols = 18;
                    const gridIdx = idx % (rows * cols);
                    const row = Math.floor(gridIdx / cols);
                    const col = gridIdx % cols;
                    const gx = (col / cols - 0.5) * size * 1.6;
                    const gy = (row / rows - 0.5) * size * 1.1;
                    const gz = Math.sin(col * 0.5 + angleY * 5) * 15;

                    targetX = cx_t * (1 - t) + gx * t;
                    targetY = cy_t * (1 - t) + gy * t;
                    targetZ = cz_t * (1 - t) + gz * t;
                } else {
                    // Phase 4 -> 5: UI Card disintegrates and launches upward
                    const t = (prog - 0.75) / 0.25;

                    const rows = 12;
                    const cols = 18;
                    const gridIdx = idx % (rows * cols);
                    const row = Math.floor(gridIdx / cols);
                    const col = gridIdx % cols;
                    const gx = (col / cols - 0.5) * size * 1.6;
                    const gy = (row / rows - 0.5) * size * 1.1;
                    const gz = Math.sin(col * 0.5 + angleY * 5) * 15;

                    const seedX = Math.sin(idx * 79.13) * size * 2;
                    const seedY = -size * 3.5 - (idx % 40) * 15; 
                    const seedZ = Math.cos(idx * 23.45) * size;

                    targetX = gx * (1 - t) + seedX * t;
                    targetY = gy * (1 - t) + seedY * t;
                    targetZ = gz * (1 - t) + seedZ * t;
                }

                p.x += (targetX - p.x) * 0.08;
                p.y += (targetY - p.y) * 0.08;
                p.z += (targetZ - p.z) * 0.08;
            });

            // 3. Draw Plexus Lines (Connect adjacent particles to look highly professional)
            if (prog < 0.85) {
                ctx.lineWidth = 0.75;
                // Dynamically adjust maximum connection distance and base opacity based on current phase size
                const currentRadius = prog < 0.25 
                    ? size * (0.15 + (prog / 0.25) * 0.3) 
                    : size * 0.45;
                const maxDistance = prog < 0.25 ? currentRadius * 0.45 : size * 0.24;
                const baseOpacity = prog < 0.25 ? 0.04 + (prog / 0.25) * 0.12 : 0.18;

                for (let i = 0; i < numParticles; i++) {
                    for (let j = i + 1; j < numParticles; j += 6) { // step optimization
                        const pA = particles[i];
                        const pB = particles[j];

                        const dx = pA.x - pB.x;
                        const dy = pA.y - pB.y;
                        const dz = pA.z - pB.z;
                        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                        if (dist < maxDistance) {
                            const opacity = (1 - dist / maxDistance) * baseOpacity;
                            ctx.strokeStyle = i % 2 === 0 
                                ? `rgba(99, 102, 241, ${opacity})` 
                                : `rgba(217, 70, 239, ${opacity})`;

                            // Rotate & Project A
                            let xA1 = pA.x * Math.cos(angleY) - pA.z * Math.sin(angleY);
                            let zA1 = pA.x * Math.sin(angleY) + pA.z * Math.cos(angleY);
                            let yA2 = pA.y * Math.cos(angleX) - zA1 * Math.sin(angleX);
                            let zA2 = pA.y * Math.sin(angleX) + zA1 * Math.cos(angleX);
                            const scaleA = 800 / (800 + zA2);

                            // Rotate & Project B
                            let xB1 = pB.x * Math.cos(angleY) - pB.z * Math.sin(angleY);
                            let zB1 = pB.x * Math.sin(angleY) + pB.z * Math.cos(angleY);
                            let yB2 = pB.y * Math.cos(angleX) - zB1 * Math.sin(angleX);
                            let zB2 = pB.y * Math.sin(angleX) + zB1 * Math.cos(angleX);
                            const scaleB = 800 / (800 + zB2);

                            ctx.beginPath();
                            ctx.moveTo(cx + xA1 * scaleA, cy + yA2 * scaleA);
                            ctx.lineTo(cx + xB1 * scaleB, cy + yB2 * scaleB);
                            ctx.stroke();
                        }
                    }
                }
            }

            // 4. Render and Project Particle Dots with elegant glowing blooms
            particles.forEach((p) => {
                let x1 = p.x * Math.cos(angleY) - p.z * Math.sin(angleY);
                let z1 = p.x * Math.sin(angleY) + p.z * Math.cos(angleY);
                let y2 = p.y * Math.cos(angleX) - z1 * Math.sin(angleX);
                let z2 = p.y * Math.sin(angleX) + z1 * Math.cos(angleX);

                const scale = 800 / (800 + z2);
                const projX = cx + x1 * scale;
                const projY = cy + y2 * scale;
                const pSize = Math.max(1, (3 - z2 / size) * scale);

                // Glow Bloom
                ctx.beginPath();
                ctx.arc(projX, projY, pSize * 2, 0, Math.PI * 2);
                ctx.fillStyle = p.color === '#6366f1' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(217, 70, 239, 0.2)';
                ctx.fill();

                // Core Dot
                ctx.beginPath();
                ctx.arc(projX, projY, pSize, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();
            });

            animationId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="w-full h-full block"
            style={{ width: '100%', height: '100%' }}
        />
    );
}
