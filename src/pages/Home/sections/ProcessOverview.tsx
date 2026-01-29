import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/constants/routes';

const steps = [
  {
    number: '1',
    title: 'Lắng nghe',
    description: 'Chúng tôi đến gặp, uống trà, và lắng nghe. Không gò bó, không kịch bản — chỉ là những câu chuyện tự nhiên.',
  },
  {
    number: '2',
    title: 'Ghi lại',
    description: 'Từng lời kể, từng khoảng lặng, từng nụ cười — được ghi lại cẩn thận bằng thiết bị chuyên nghiệp.',
  },
  {
    number: '3',
    title: 'Biên tập',
    description: 'Chúng tôi sắp xếp, chỉnh sửa, nhưng giữ nguyên chất giọng — để câu chuyện vẫn là của họ.',
  },
  {
    number: '4',
    title: 'Lưu giữ',
    description: 'Sách in, video, audio, AR — nhiều cách để giữ lại, nhiều cách để nhớ về.',
  },
];

export const ProcessOverview: React.FC = () => {
  return (
    <section className="py-24 md:py-32 paper-texture">
      <div className="container-wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-20"
        >
          <span className="text-ink-muted text-sm tracking-[0.15em] uppercase block mb-6">
            Quy trình
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight">
            Không vội vã.{' '}
            <em className="text-ink-faded">Vì ký ức cần được đối xử nhẹ nhàng.</em>
          </h2>
        </motion.div>

        {/* Steps - flowing layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={cn(
                'relative',
                index % 2 === 1 && 'md:mt-16'
              )}
            >
              {/* Number */}
              <span className="font-serif text-8xl text-rust/30 leading-none absolute -top-8 -left-4">
                {step.number}
              </span>

              {/* Content */}
              <div className="relative pt-8 pl-8">
                <h3 className="font-serif text-2xl text-ink mb-4">
                  {step.title}
                </h3>
                <p className="text-ink-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <Link
            to={ROUTES.PROCESS}
            className={cn(
              'inline-flex items-center gap-2',
              'text-ink-faded hover:text-ink',
              'text-sm tracking-wide',
              'border-b border-transparent hover:border-ink-muted',
              'transition-all duration-300'
            )}
          >
            Xem chi tiết quy trình
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
