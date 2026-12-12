import { useEffect, useRef } from "react";

interface Node {
    x: number;
    y: number;
    vx: number;
    vy: number;
    baseX: number;
    baseY: number;
    radius: number;
    pulse: number;
}

export default function ConstellationGrid() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d", { alpha: true });
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let animationFrame = 0;
        let nodes: Node[] = [];

        const mouse = {
            x: -1000,
            y: -1000,
            radius: 180,
        };

        // Initialize canvas
        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            width = window.innerWidth;
            height = window.innerHeight;

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            nodes = [];

            const spacing = 75;
            const columns = Math.ceil(width / spacing) + 1;
            const rows = Math.ceil(height / spacing) + 1;

            for (let i = 0; i < columns; i++) {
                for (let j = 0; j < rows; j++) {
                    const x = i * spacing;
                    const y = j * spacing;

                    nodes.push({
                        x,
                        y,
                        vx: 0,
                        vy: 0,
                        baseX: x,
                        baseY: y,
                        radius: Math.random() * 1.2 + 0.8,
                        pulse: Math.random() * Math.PI * 2,
                    });
                }
            }
        };

        // Pointer interaction (desktop mouse, touch, stylus)
        const handlePointerMove = (e: PointerEvent) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        const handlePointerLeave = () => {
            mouse.x = -1000;
            mouse.y = -1000;
        };

        resize();

        window.addEventListener("resize", resize, { passive: true });
        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        window.addEventListener("pointerdown", handlePointerMove, { passive: true });
        document.addEventListener("pointerleave", handlePointerLeave, { passive: true });
        window.addEventListener("blur", handlePointerLeave, { passive: true });

        let lastTime = performance.now();

        // Animation
        const animate = (now: number) => {
            const dt = Math.min((now - lastTime) / 1000, 0.033);
            lastTime = now;

            ctx.clearRect(0, 0, width, height);

            // Update particle positions
            for (const node of nodes) {
                node.pulse += dt * 2;

                const dx = mouse.x - node.x;
                const dy = mouse.y - node.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                // Mouse repulsion
                if (distance < mouse.radius && distance > 0) {
                    const force = (1 - distance / mouse.radius) * 650;

                    node.vx -= (dx / distance) * force * dt;
                    node.vy -= (dy / distance) * force * dt;
                }

                // Return to original position
                node.vx += (node.baseX - node.x) * 12 * dt;
                node.vy += (node.baseY - node.y) * 12 * dt;

                node.vx *= 0.88;
                node.vy *= 0.88;

                node.x += node.vx;
                node.y += node.vy;
            }

            // Draw connecting lines
            const maxDistance = 105;

            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];

                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];

                    const dx = a.x - b.x;
                    const dy = a.y - b.y;

                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < maxDistance) {
                        const opacity = (1 - distance / maxDistance) * 0.17;

                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);

                        ctx.strokeStyle = `rgba(100, 170, 255, ${opacity})`;
                        ctx.lineWidth = 0.7;
                        ctx.stroke();
                    }
                }
            }

            // Draw particles
            for (const node of nodes) {
                const dx = mouse.x - node.x;
                const dy = mouse.y - node.y;

                const distance = Math.sqrt(dx * dx + dy * dy);
                const isActive = distance < mouse.radius;

                const opacity = isActive
                    ? 0.85
                    : 0.25 + Math.sin(node.pulse) * 0.12;

                ctx.beginPath();

                ctx.arc(
                    node.x,
                    node.y,
                    isActive
                        ? node.radius * 1.8
                        : node.radius + Math.sin(node.pulse) * 0.2,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = isActive
                    ? `rgba(56, 189, 248, ${opacity})`
                    : `rgba(180, 200, 255, ${opacity})`;

                ctx.fill();

                // Mouse interaction rings
                if (isActive && distance < 90) {
                    ctx.beginPath();

                    ctx.arc(
                        node.x,
                        node.y,
                        10 + Math.sin(node.pulse * 3) * 4,
                        0,
                        Math.PI * 2
                    );

                    ctx.strokeStyle = "rgba(56, 189, 248, 0.3)";
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }

            animationFrame = requestAnimationFrame(animate);
        };

        animationFrame = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animationFrame);

            window.removeEventListener("resize", resize);
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerdown", handlePointerMove);
            document.removeEventListener("pointerleave", handlePointerLeave);
            window.removeEventListener("blur", handlePointerLeave);
        };
    }, []);

    return (
        <div className="absolute inset-0 h-full w-full overflow-hidden pointer-events-none">
            <canvas
                ref={canvasRef}
                className="absolute inset-0 h-full w-full"
            />
        </div>
    );
}