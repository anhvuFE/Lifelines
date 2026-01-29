import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

interface DustParticlesProps {
  count?: number;
  color?: string;
}

export const DustParticles: React.FC<DustParticlesProps> = ({
  count = 30,
  color = 'rgba(212, 196, 168, 0.4)',
}) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 20 + 15,
        delay: Math.random() * 10,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }
    setParticles(newParticles);
  }, [count]);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-[9990] overflow-hidden"
    >
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            backgroundColor: color,
            opacity: particle.opacity,
            filter: 'blur(0.5px)',
          }}
          animate={{
            y: [0, -100, -200],
            x: [0, Math.random() * 50 - 25, Math.random() * 100 - 50],
            opacity: [0, particle.opacity, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {/* Light beam effect */}
      <div
        className="absolute top-0 right-[20%] w-[200px] h-full opacity-[0.03]"
        style={{
          background: 'linear-gradient(180deg, rgba(255,250,240,0.8) 0%, transparent 60%)',
          transform: 'skewX(-15deg)',
          filter: 'blur(30px)',
        }}
      />
    </div>
  );
};

// Simpler floating motes for lighter performance
export const FloatingMotes: React.FC<{ count?: number }> = ({ count = 15 }) => {
  const motes = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 15 + Math.random() * 10,
    size: 2 + Math.random() * 2,
  }));

  return (
    <div className="pointer-events-none fixed inset-0 z-[9990] overflow-hidden">
      {motes.map((mote) => (
        <motion.div
          key={mote.id}
          className="absolute rounded-full bg-sepia/20"
          style={{
            left: `${mote.left}%`,
            width: mote.size,
            height: mote.size,
            filter: 'blur(1px)',
          }}
          initial={{ y: '100vh', opacity: 0 }}
          animate={{
            y: '-10vh',
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
};
