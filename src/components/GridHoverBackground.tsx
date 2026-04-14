'use client';

import { useRef, useEffect } from 'react';

const CELL_SIZE = 28;
const HOVER_RADIUS = 70;
const RIPPLE_DURATION = 1200;
const RIPPLE_MAX_RADIUS = 320;
const RING_THICKNESS = 14;

export default function GridHoverBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const ripplesRef = useRef<Array<{ id: number; x: number; y: number; start: number }>>([]);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const animate = () => {
      if (!ctx) return;

      // Clear canvas
      ctx.fillStyle = 'transparent';
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw grid background
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;

      for (let x = 0; x <= canvas.width; x += CELL_SIZE) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      for (let y = 0; y <= canvas.height; y += CELL_SIZE) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw cells with hover and ripple effects
      const cols = Math.ceil(canvas.width / CELL_SIZE) + 1;
      const rows = Math.ceil(canvas.height / CELL_SIZE) + 1;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const cx = col * CELL_SIZE + CELL_SIZE / 2;
          const cy = row * CELL_SIZE + CELL_SIZE / 2;

          // Hover effect
          const dx = mouseRef.current.x - cx;
          const dy = mouseRef.current.y - cy;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const hover = Math.max(0, 1 - distance / HOVER_RADIUS);

          // Ripple effect
          let rippleEffect = 0;

          ripplesRef.current.forEach((r) => {
            const t = (performance.now() - r.start) / RIPPLE_DURATION;
            if (t > 1) return;

            const eased = 1 - Math.pow(1 - t, 3);
            const radius = eased * RIPPLE_MAX_RADIUS;

            const rdx = cx - r.x;
            const rdy = cy - r.y;
            const dist = Math.sqrt(rdx * rdx + rdy * rdy);

            const ring = Math.exp(-Math.pow(dist - radius, 2) / (2 * RING_THICKNESS * RING_THICKNESS));
            rippleEffect += ring * (1 - t);
          });

          const intensity = Math.min(1, hover + rippleEffect);

          if (intensity > 0.01) {
            ctx.fillStyle = `rgba(99, 102, 241, ${intensity * 0.8})`;
            ctx.fillRect(
              col * CELL_SIZE,
              row * CELL_SIZE,
              CELL_SIZE,
              CELL_SIZE
            );
          }
        }
      }

      // Clean up expired ripples
      ripplesRef.current = ripplesRef.current.filter(
        (r) => performance.now() - r.start < RIPPLE_DURATION
      );

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: -9999, y: -9999 };
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();

    const ripple = {
      id: Date.now(),
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      start: performance.now(),
    };

    ripplesRef.current.push(ripple);
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden cursor-crosshair"
    >
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        className="absolute inset-0 block"
      />
    </div>
  );
}
