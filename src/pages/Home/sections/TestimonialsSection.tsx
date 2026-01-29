import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/utils/cn';

const stories = [
  {
    id: '1',
    quote: 'Khi ba mất, tôi nghĩ mình đã mất tất cả. Nhưng giờ, mỗi khi nhớ ba, tôi lấy cuốn sách ra, đọc lại những câu chuyện ba kể... và cảm giác như ba vẫn đang ngồi đây.',
    author: 'Chị Thanh Hà',
    context: 'Sách hồi ức cho ba',
    image: '/assets/images/testimonial-1.svg',
  },
  {
    id: '2',
    quote: 'Lần đầu tiên con trai tôi được nghe giọng ông cố — qua một bức ảnh cũ. Cháu hỏi: "Mẹ ơi, ông cố đang ở đâu vậy?" Tôi không biết trả lời sao, chỉ ôm con và khóc.',
    author: 'Chị Minh Châu',
    context: 'Trải nghiệm AR',
    image: '/assets/images/testimonial-2.svg',
  },
];

export const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const quoteMarkY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 paper-texture-dark overflow-hidden">
      <div className="container-wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <span className="text-ink-muted text-sm tracking-[0.15em] uppercase block mb-6">
            Những câu chuyện thật
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight max-w-xl">
            Từ những gia đình đã tin tưởng chúng tôi
          </h2>
        </motion.div>

        {/* Stories - editorial quote style */}
        <div className="space-y-24 md:space-y-32">
          {stories.map((story, index) => (
            <motion.blockquote
              key={story.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              className={cn(
                'grid grid-cols-1 md:grid-cols-12 gap-8 items-center',
                index % 2 === 1 && 'md:text-right'
              )}
            >
              {/* Quote mark with parallax */}
              <motion.div
                style={{ y: quoteMarkY }}
                className={cn(
                  'md:col-span-2 hidden md:block',
                  index % 2 === 1 && 'md:order-3'
                )}
              >
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="font-serif text-[120px] text-sepia/20 leading-none block"
                >
                  "
                </motion.span>
              </motion.div>

              {/* Avatar/Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className={cn(
                  'md:col-span-2',
                  index % 2 === 1 ? 'md:order-1' : 'md:order-1'
                )}
              >
                <motion.div
                  whileHover={{ rotate: 0, scale: 1.05 }}
                  className={cn(
                    'w-24 h-24 md:w-full md:h-auto md:aspect-square',
                    'bg-cream p-2 shadow-photo',
                    'transform',
                    index % 2 === 0 ? 'rotate-3' : '-rotate-3',
                    index % 2 === 1 && 'md:ml-auto'
                  )}
                >
                  <img
                    src={story.image}
                    alt={story.author}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </motion.div>

              {/* Quote content */}
              <div className={cn(
                'md:col-span-8',
                index % 2 === 1 && 'md:order-2'
              )}>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="font-serif text-xl md:text-2xl lg:text-3xl text-ink leading-relaxed mb-8"
                >
                  <span className="md:hidden font-serif text-4xl text-sepia/30 mr-2">"</span>
                  <em>{story.quote}</em>
                </motion.p>

                <motion.footer
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <cite className="not-italic flex items-center gap-4 flex-wrap">
                    <span className="text-ink font-medium text-lg">{story.author}</span>
                    <span className="w-8 h-px bg-sepia/30" />
                    <span className="text-ink-muted text-sm">{story.context}</span>
                  </cite>
                </motion.footer>
              </div>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};
