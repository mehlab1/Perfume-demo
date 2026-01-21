'use client';

import { useState } from 'react';
import { useLenisScroll, useLenisScrollTo, useLenisControl } from '@/app/hooks/useLenis';

export default function LenisExample() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollTo = useLenisScrollTo();
  const { stop, start } = useLenisControl();

  // Track scroll progress
  useLenisScroll((lenis) => {
    const progress = lenis.progress || 0;
    setScrollProgress(Math.round(progress * 100));
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <div className="bg-black/90 text-white p-6 rounded-lg shadow-2xl space-y-4 min-w-[200px]">
        <div className="text-sm font-mono">
          <div className="text-red font-bold mb-2">Lenis Controls</div>
          <div className="text-white/70">
            Scroll: <span className="text-white font-bold">{scrollProgress}%</span>
          </div>
        </div>
        
        <div className="space-y-2">
          <button
            onClick={() => scrollTo(0, { duration: 1 })}
            className="w-full px-4 py-2 bg-red hover:bg-red-600 rounded text-sm font-medium transition-colors"
          >
            Scroll to Top
          </button>
          
          <button
            onClick={() => scrollTo('#features', { offset: -100 })}
            className="w-full px-4 py-2 bg-white text-black hover:bg-white/90 rounded text-sm font-medium transition-colors"
          >
            Go to Features
          </button>
          
          <div className="flex gap-2">
            <button
              onClick={stop}
              className="flex-1 px-3 py-2 bg-white/10 hover:bg-white/20 rounded text-xs transition-colors"
            >
              Stop
            </button>
            <button
              onClick={start}
              className="flex-1 px-3 py-2 bg-white/10 hover:bg-white/20 rounded text-xs transition-colors"
            >
              Start
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
