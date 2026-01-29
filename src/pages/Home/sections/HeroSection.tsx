import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/constants/routes';
import { TypewriterText } from '@/components/effects';

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Parallax effects
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100svh] flex items-center paper-texture overflow-hidden"
    >
      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(44,36,22,0.03)_100%)]" />

      <div className="container-wide relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[80svh] py-24">
          {/* Text content - takes more space */}
          <motion.div
            style={{ y: textY, opacity }}
            className="lg:col-span-7 xl:col-span-6"
          >
            {/* Small intro text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-ink-muted text-sm tracking-[0.2em] uppercase mb-8"
            >
              Bảo tàng ký ức gia đình
            </motion.p>

            {/* Main headline - with text reveal */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="font-serif text-ink leading-[1.1] mb-8"
            >
              <motion.span
                className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
                initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                Giọng nói ấy,
              </motion.span>
              <motion.span
                className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-2"
                initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
              >
                <em className="text-ink-faded">vẫn còn đây</em>
              </motion.span>
            </motion.h1>

            {/* Subtext - intimate, personal */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="text-ink-light text-lg md:text-xl leading-relaxed max-w-lg mb-12 font-serif overflow-visible relative"
              style={{ paddingTop: '55px' }}
            >
              <TypewriterText speed={80} showPen={true}>
                Chúng tôi ghi lại câu chuyện của những người bạn yêu thương — để khi họ không còn bên cạnh, giọng nói ấy, nụ cười ấy, vẫn mãi được lưu giữ.
              </TypewriterText>
            </motion.div>

            {/* CTA - subtle, not pushy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="flex flex-wrap items-center gap-6"
            >
              <Link
                to={ROUTES.EXPERIENCE}
                className={cn(
                  'group inline-flex items-center gap-3',
                  'px-6 py-3 rounded',
                  'bg-rust',
                  'text-sm tracking-wide font-medium',
                  'transition-all duration-500',
                  'hover:bg-rust/90',
                  'shadow-md hover:shadow-lg'
                )}
                style={{ color: '#FFFEF9' }}
              >
                Trải nghiệm thử
                <motion.svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </Link>

              <Link
                to={ROUTES.ABOUT}
                className={cn(
                  'text-ink-faded hover:text-ink',
                  'text-sm tracking-wide',
                  'border-b border-transparent hover:border-ink-muted',
                  'transition-all duration-300'
                )}
              >
                Đọc câu chuyện của chúng tôi
              </Link>
            </motion.div>
          </motion.div>

          {/* Visual element - film strip / photo collage feel with parallax */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.8 }}
            style={{ y: photoY }}
            className="lg:col-span-5 xl:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:ml-auto">
              {/* Main photo with hover effect */}
              <motion.div
                className={cn(
                  'absolute inset-0',
                  'bg-cream shadow-photo',
                  'transform rotate-2 overflow-hidden'
                )}
                style={{ padding: '12px 12px 48px' }}
                whileHover={{
                  rotate: 0,
                  scale: 1.02,
                  transition: { duration: 0.4 },
                }}
              >
                <motion.img
                  src="/assets/images/hero-photo.svg"
                  alt="Ông ngoại ngồi bên cửa sổ"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
                <span className="absolute bottom-4 left-3 font-serif text-ink-muted italic text-sm">
                  "Ba kể về ngày đầu gặp mẹ..."
                </span>
              </motion.div>

              {/* Overlapping smaller photo with float animation */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: [0, -8, 0],
                }}
                transition={{
                  opacity: { duration: 0.8, delay: 1.3 },
                  y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.3 },
                }}
                whileHover={{ scale: 1.1, rotate: 0 }}
                className={cn(
                  'absolute -bottom-8 -left-8 w-32 h-40',
                  'bg-cream p-2 pb-8 shadow-lifted overflow-hidden',
                  'transform -rotate-6 cursor-pointer'
                )}
              >
                <img
                  src="/assets/images/memory-3.svg"
                  alt="Ảnh cũ"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Handwritten note with subtle animation */}
              <motion.div
                initial={{ opacity: 0, rotate: -10 }}
                animate={{ opacity: 1, rotate: -3 }}
                transition={{ duration: 0.8, delay: 1.5 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                className={cn(
                  'absolute -top-4 -right-4',
                  'bg-cream px-4 py-2 shadow-soft',
                  'font-serif italic text-ink-faded text-sm cursor-pointer'
                )}
              >
                Sài Gòn, 1975
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator with pulse */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.span
          className="text-ink-muted text-xs tracking-widest uppercase"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Cuộn xuống
        </motion.span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-ink/30 to-transparent"
        />
      </motion.div>
    </section>
  );
};
