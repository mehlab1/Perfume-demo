'use client';

import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Note {
  name: string;
  x: number;
  y: number;
  intensity: number;
}

const notes: Note[] = [
  { name: 'Oud', x: 0.3, y: 0.3, intensity: 0.9 },
  { name: 'Rose', x: 0.7, y: 0.4, intensity: 0.7 },
  { name: 'Amber', x: 0.5, y: 0.6, intensity: 0.8 },
  { name: 'Musk', x: 0.2, y: 0.7, intensity: 0.6 },
  { name: 'Vanilla', x: 0.8, y: 0.8, intensity: 0.5 },
];

export default function ScentProfile() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0.5, y: 0.5 });
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      // Clear canvas
      ctx.clearRect(0, 0, rect.width, rect.height);

      // Draw connection lines from cursor to each note
      notes.forEach((note) => {
        const noteX = note.x * rect.width;
        const noteY = note.y * rect.height;
        const cursorX = cursorPos.x * rect.width;
        const cursorY = cursorPos.y * rect.height;

        const distance = Math.hypot(noteX - cursorX, noteY - cursorY);
        const maxDistance = Math.hypot(rect.width, rect.height) * 0.5;
        const proximity = 1 - Math.min(distance / maxDistance, 1);

        // Draw line
        const lineOpacity = proximity * note.intensity * 0.4;
        const lineWidth = proximity * note.intensity * 4;

        ctx.strokeStyle = `rgba(227, 27, 35, ${lineOpacity})`;
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        ctx.moveTo(cursorX, cursorY);
        ctx.lineTo(noteX, noteY);
        ctx.stroke();

        // Draw note circle
        const circleSize = 8 + proximity * note.intensity * 12;
        ctx.fillStyle = `rgba(227, 27, 35, ${0.3 + proximity * 0.7})`;
        ctx.beginPath();
        ctx.arc(noteX, noteY, circleSize, 0, Math.PI * 2);
        ctx.fill();

        // Draw glow
        const gradient = ctx.createRadialGradient(
          noteX,
          noteY,
          0,
          noteX,
          noteY,
          circleSize * 2
        );
        gradient.addColorStop(0, `rgba(227, 27, 35, ${proximity * 0.3})`);
        gradient.addColorStop(1, 'rgba(227, 27, 35, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(noteX, noteY, circleSize * 2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw cursor
      const cursorX = cursorPos.x * rect.width;
      const cursorY = cursorPos.y * rect.height;
      ctx.fillStyle = 'rgba(227, 27, 35, 0.8)';
      ctx.beginPath();
      ctx.arc(cursorX, cursorY, 6, 0, Math.PI * 2);
      ctx.fill();
    };

    render();

    const resizeObserver = new ResizeObserver(render);
    resizeObserver.observe(canvas);

    return () => resizeObserver.disconnect();
  }, [cursorPos]);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!containerRef.current || (!isDragging && e.pointerType !== 'mouse'))
      return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setCursorPos({
      x: Math.max(0, Math.min(1, x)),
      y: Math.max(0, Math.min(1, y)),
    });
  };

  return (
    <section className="bg-black py-32">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-serif text-7xl font-bold text-white mb-6">
            Scent Profile
          </h2>
          <p className="text-white/60 text-2xl max-w-2xl">
            Drag or move your cursor to explore the intensity and relationships
            between fragrance notes
          </p>
        </motion.div>

        <div
          ref={containerRef}
          className="relative w-full aspect-[16/9] bg-white/5 rounded-lg overflow-hidden cursor-none"
          onPointerMove={handlePointerMove}
          onPointerDown={() => setIsDragging(true)}
          onPointerUp={() => setIsDragging(false)}
          onPointerLeave={() => setIsDragging(false)}
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
          />

          {/* Note Labels */}
          {notes.map((note, i) => {
            const distance = Math.hypot(
              note.x - cursorPos.x,
              note.y - cursorPos.y
            );
            const proximity = 1 - Math.min(distance / 0.5, 1);

            return (
              <motion.div
                key={i}
                className="absolute pointer-events-none"
                style={{
                  left: `${note.x * 100}%`,
                  top: `${note.y * 100}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: 0.4 + proximity * 0.6,
                  scale: 1 + proximity * 0.2,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              >
                <span className="text-white text-lg font-semibold drop-shadow-lg">
                  {note.name}
                </span>
              </motion.div>
            );
          })}

          {/* Instruction Overlay */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: isDragging ? 0 : 1 }}
            className="absolute top-8 left-1/2 -translate-x-1/2 text-white/40 text-sm pointer-events-none"
          >
            {cursorPos.x === 0.5 && cursorPos.y === 0.5
              ? 'Move your cursor or drag to explore'
              : 'Exploring...'}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
