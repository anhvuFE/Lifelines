import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Point {
  x: number;
  y: number;
  id: number;
}

export const CursorTrail: React.FC = () => {
  const [points, setPoints] = useState<Point[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let idCounter = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      const newPoint: Point = {
        x: e.clientX,
        y: e.clientY,
        id: idCounter++,
      };

      setPoints((prev) => [...prev.slice(-12), newPoint]);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setPoints([]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Clean up old points
  useEffect(() => {
    const interval = setInterval(() => {
      setPoints((prev) => prev.slice(-8));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[10000]">
      <AnimatePresence>
        {points.map((point, index) => (
          <motion.div
            key={point.id}
            initial={{ opacity: 0.6, scale: 1 }}
            animate={{ opacity: 0, scale: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="absolute rounded-full bg-sepia/30"
            style={{
              left: point.x - 4,
              top: point.y - 4,
              width: 8 - index * 0.5,
              height: 8 - index * 0.5,
              filter: 'blur(2px)',
            }}
          />
        ))}
      </AnimatePresence>

      {/* Main cursor glow */}
      {points.length > 0 && (
        <motion.div
          className="absolute rounded-full"
          animate={{
            x: points[points.length - 1]?.x - 20,
            y: points[points.length - 1]?.y - 20,
          }}
          transition={{ type: 'spring', damping: 30, stiffness: 200 }}
          style={{
            width: 40,
            height: 40,
            background: 'radial-gradient(circle, rgba(212,196,168,0.2) 0%, transparent 70%)',
          }}
        />
      )}
    </div>
  );
};
