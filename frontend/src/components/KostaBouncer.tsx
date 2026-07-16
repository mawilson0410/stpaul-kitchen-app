import React, { useEffect, useRef } from 'react';
import { KOSTA_ICON } from '../foodIcons';

const SIZE = 168;

const KostaBouncer: React.FC = () => {
  const ref = useRef<HTMLImageElement>(null);
  const pos = useRef({ x: 40, y: 80, vx: 2.4, vy: 2.1 });

  useEffect(() => {
    let frame = 0;

    const tick = () => {
      const el = ref.current;
      if (!el) {
        frame = requestAnimationFrame(tick);
        return;
      }

      const maxX = Math.max(0, window.innerWidth - SIZE);
      const maxY = Math.max(0, window.innerHeight - SIZE);
      const next = pos.current;

      next.x += next.vx;
      next.y += next.vy;

      if (next.x <= 0 || next.x >= maxX) {
        next.vx *= -1;
        next.x = Math.min(Math.max(next.x, 0), maxX);
      }
      if (next.y <= 0 || next.y >= maxY) {
        next.vy *= -1;
        next.y = Math.min(Math.max(next.y, 0), maxY);
      }

      el.style.transform = `translate(${next.x}px, ${next.y}px)`;
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <img
      ref={ref}
      src={KOSTA_ICON}
      alt="Kosta mode"
      className="pointer-events-none fixed top-0 left-0 z-40 rounded-full object-cover shadow-lg border-4 border-white"
      style={{ width: SIZE, height: SIZE, willChange: 'transform' }}
    />
  );
};

export default KostaBouncer;
