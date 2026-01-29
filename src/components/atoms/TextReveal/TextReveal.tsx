import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { cn } from '@/utils/cn';

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  duration?: number;
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3';
}

export const TextReveal: React.FC<TextRevealProps> = ({
  children,
  className,
  delay = 0,
  duration = 0.05,
  as: Component = 'p',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const words = children.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: duration,
        delayChildren: delay,
      },
    },
  };

  const child = {
    hidden: {
      opacity: 0,
      y: 20,
      filter: 'blur(10px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={container}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={cn('flex flex-wrap', className)}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={child}
          className="inline-block mr-[0.25em]"
          style={{ display: 'inline-block' }}
        >
          <Component className="inline">{word}</Component>
        </motion.span>
      ))}
    </motion.div>
  );
};

// Ink pen/quill icon component - darker and more visible
const InkPenIcon: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Quill feather outline */}
    <path
      d="M52 4C52 4 48 8 44 16C40 24 36 32 32 40C28 48 24 52 20 56L16 60"
      stroke="#3E2723"
      strokeWidth="3"
      fill="none"
    />
    {/* Feather body - darker */}
    <path
      d="M52 4C44 6 36 12 32 20C28 28 26 36 24 44C22 52 20 56 16 60"
      fill="#8B5A2B"
      stroke="#5D4037"
      strokeWidth="2.5"
    />
    {/* Feather detail lines - more visible */}
    <path d="M48 8L36 24" stroke="#6D4C41" strokeWidth="1.5" />
    <path d="M44 12L34 28" stroke="#6D4C41" strokeWidth="1.5" />
    <path d="M40 18L30 34" stroke="#6D4C41" strokeWidth="1.5" />
    <path d="M36 24L28 40" stroke="#6D4C41" strokeWidth="1.5" />
    {/* Pen tip - darker */}
    <path
      d="M16 60L10 68L22 54"
      fill="#1a1a1a"
      stroke="#000000"
      strokeWidth="2"
    />
    {/* Ink on tip */}
    <circle cx="12" cy="66" r="3" fill="#000000" />
  </svg>
);

// Typewriter/Ink pen effect for quotes
export const TypewriterText: React.FC<{
  children: string;
  className?: string;
  speed?: number;
  showPen?: boolean;
  inkColor?: string;
}> = ({ children, className, speed = 40, showPen = true, inkColor }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isComplete, setIsComplete] = useState(false);

  const characters = children.split('');

  // Track typing progress
  useEffect(() => {
    if (!isInView) return;

    let index = 0;
    const interval = setInterval(() => {
      if (index < characters.length) {
        setCurrentIndex(index);
        index++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [isInView, characters.length, speed]);

  return (
    <span ref={ref} className={cn('relative', className)}>
      {characters.map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 3 }}
          animate={index <= currentIndex ? { opacity: 1, y: 0 } : { opacity: 0, y: 3 }}
          transition={{
            duration: 0.1,
            ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
          }}
          style={inkColor ? { color: inkColor } : undefined}
          className="relative"
        >
          {char}
          {/* Pen icon follows the current character */}
          {showPen && index === currentIndex && !isComplete && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: [0, -3, 0, 3, 0],
              }}
              transition={{
                opacity: { duration: 0.15 },
                scale: { duration: 0.15 },
                rotate: { duration: 0.2, repeat: Infinity },
              }}
              className="absolute inline-block"
              style={{
                top: '-45px',
                left: '-5px',
                pointerEvents: 'none',
                zIndex: 50,
                filter: 'drop-shadow(3px 3px 4px rgba(0,0,0,0.3))',
              }}
            >
              <InkPenIcon size={44} />
            </motion.span>
          )}
        </motion.span>
      ))}

      {/* Ink splash effect when pen moves */}
      {showPen && !isComplete && currentIndex >= 0 && (
        <motion.span
          key={currentIndex}
          initial={{ opacity: 0.8, scale: 0 }}
          animate={{ opacity: 0, scale: 1.5 }}
          transition={{ duration: 0.3 }}
          className="absolute w-1 h-1 rounded-full"
          style={{
            backgroundColor: '#2A2521',
            pointerEvents: 'none',
          }}
        />
      )}
    </span>
  );
};

// Handwriting effect - more organic, pen-like movement
export const HandwritingText: React.FC<{
  children: string;
  className?: string;
  speed?: number;
}> = ({ children, className, speed = 50 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const characters = children.split('');

  return (
    <span ref={ref} className={cn('relative inline', className)}>
      {characters.map((char, index) => {
        // Random slight variations for organic feel
        const randomRotate = (Math.random() - 0.5) * 2;
        const randomY = (Math.random() - 0.5) * 1;

        return (
          <motion.span
            key={index}
            initial={{
              opacity: 0,
              y: 8,
              rotate: -5,
              scale: 0.8,
            }}
            animate={isInView ? {
              opacity: 1,
              y: randomY,
              rotate: randomRotate,
              scale: 1,
            } : {}}
            transition={{
              duration: 0.2,
              delay: isInView ? index * (speed / 1000) : 0,
              ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number], // Bouncy pen stroke
            }}
            className="inline-block"
            style={{
              transformOrigin: 'bottom left',
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        );
      })}
    </span>
  );
};
