import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/constants/routes';

export const ARPreviewSection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-sepia/10 overflow-hidden">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:order-2"
          >
            <span className="text-rust text-sm tracking-[0.15em] uppercase mb-6 block">
              Công nghệ mới
            </span>

            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-ink leading-[1.15] mb-8">
              Quét ảnh.
              <br />
              <em className="text-ink-faded">Nghe giọng nói.</em>
            </h2>

            <p className="text-ink-light text-lg leading-relaxed mb-8 max-w-lg">
              Một bức ảnh cũ kẹp trong album. Bạn lấy điện thoại ra, đưa camera lên —
              và bỗng nhiên, giọng ông ngoại vang lên, kể về ngày ấy...
            </p>

            <p className="text-ink-muted text-sm leading-relaxed mb-10 max-w-lg">
              Không cần cài app. Chỉ cần quét mã QR trên ảnh. Công nghệ AR biến mỗi
              bức ảnh in thành một cánh cửa về quá khứ.
            </p>

            <Link
              to={ROUTES.EXPERIENCE}
              className={cn(
                'inline-flex items-center gap-3',
                'px-6 py-3 rounded',
                'bg-rust',
                'text-sm tracking-wide font-medium',
                'hover:bg-rust/90',
                'transition-colors duration-300',
                'shadow-md hover:shadow-lg'
              )}
              style={{ color: '#FFFEF9' }}
            >
              <span>Trải nghiệm ngay</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>

          {/* Visual - Phone mockup */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:order-1 relative"
          >
            <div className="relative max-w-xs mx-auto lg:mx-0">
              {/* Phone with scan animation */}
              <div className="relative">
                <img
                  src="/assets/images/phone-mockup.svg"
                  alt="Điện thoại quét ảnh AR"
                  className="w-full h-auto"
                />

                {/* Scan line animation overlay */}
                <motion.div
                  animate={{ y: ['15%', '65%', '15%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-transparent via-rust to-transparent opacity-80"
                />
              </div>

              {/* Floating photo behind */}
              <motion.div
                animate={{ rotate: [-3, -1, -3], y: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className={cn(
                  'absolute -z-10 -bottom-8 -right-8',
                  'w-32 h-40 bg-cream p-2 pb-6 overflow-hidden',
                  'shadow-lifted transform rotate-6'
                )}
              >
                <img
                  src="/assets/images/memory-1.svg"
                  alt="Ảnh kỷ niệm"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
