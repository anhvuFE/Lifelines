import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/constants/routes';

const steps = [
  {
    number: '01',
    title: 'Trò chuyện đầu tiên',
    description: `Chúng tôi gặp bạn — nghe về người bạn muốn lưu giữ ký ức, hiểu về gia đình,
    về những câu chuyện muốn được kể. Cuộc gặp này miễn phí, không ràng buộc.`,
    duration: '1-2 tiếng',
  },
  {
    number: '02',
    title: 'Lắng nghe & ghi lại',
    description: `Chúng tôi đến gặp người thân của bạn — có thể tại nhà, quán cà phê quen thuộc,
    hay bất cứ đâu họ cảm thấy thoải mái. Không kịch bản, không câu hỏi cứng nhắc.
    Chỉ là những cuộc trò chuyện tự nhiên, được ghi lại cẩn thận.`,
    duration: '3-5 buổi, mỗi buổi 1.5-2 tiếng',
  },
  {
    number: '03',
    title: 'Biên tập & sáng tạo',
    description: `Từ hàng giờ ghi âm, chúng tôi chắt lọc, sắp xếp, viết lại.
    Nhưng luôn giữ nguyên giọng kể — cách họ dừng lại, cách họ nhấn mạnh,
    những từ họ hay dùng. Câu chuyện vẫn là của họ.`,
    duration: '2-4 tuần',
  },
  {
    number: '04',
    title: 'Hoàn thiện & bàn giao',
    description: `Sách được in, video được dựng, AR được tích hợp.
    Chúng tôi bàn giao sản phẩm tận tay — và nếu cần, hướng dẫn cả gia đình
    cách sử dụng, cách bảo quản.`,
    duration: '1-2 tuần',
  },
];

const Process: React.FC = () => {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 paper-texture">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-ink-muted text-sm tracking-[0.15em] uppercase block mb-6">
              Quy trình
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.1] mb-8">
              Chậm rãi,{' '}
              <em className="text-ink-faded">như cách ký ức nên được đối xử</em>
            </h1>
            <p className="text-ink-light text-lg leading-relaxed">
              Không có quy trình công nghiệp ở đây. Mỗi gia đình là một dự án riêng,
              được chăm chút từ đầu đến cuối.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 md:py-32 paper-texture-dark">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={cn(
                  'relative pb-16 md:pb-24',
                  index < steps.length - 1 && 'border-l border-sepia/30 ml-8 pl-12'
                )}
              >
                {/* Number circle */}
                <div className={cn(
                  'absolute -left-8 top-0',
                  'w-16 h-16 rounded-full',
                  'bg-paper border border-sepia/30',
                  'flex items-center justify-center',
                  'font-serif text-2xl text-ink-faded'
                )}>
                  {step.number}
                </div>

                {/* Content */}
                <div className={cn(index === 0 && 'ml-20')}>
                  <h2 className="font-serif text-2xl md:text-3xl text-ink mb-4">
                    {step.title}
                  </h2>
                  <p className="text-ink-light leading-relaxed whitespace-pre-line mb-4">
                    {step.description}
                  </p>
                  <span className="text-ink-muted text-sm font-serif italic">
                    Thời gian: {step.duration}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-24 md:py-32 paper-texture">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <p className="font-serif text-xl md:text-2xl text-ink-faded italic leading-relaxed mb-10">
              "Chúng tôi không vội. Vì ký ức của người thân bạn xứng đáng được đối xử
              với sự tôn trọng và tận tâm nhất."
            </p>
            <Link
              to={ROUTES.CONTACT}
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
              Bắt đầu cuộc trò chuyện
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Process;
