import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/constants/routes';

const services = [
  {
    id: 'memoir',
    number: '01',
    title: 'Sách hồi ức',
    description: 'Gom góp những câu chuyện rời rạc thành một cuốn sách — được viết bằng chính giọng kể của người thân bạn.',
    detail: 'Từ những buổi trò chuyện thân mật, chúng tôi biên soạn thành một cuốn sách in trang trọng.',
    image: '/assets/images/memoir-book.svg',
  },
  {
    id: 'video',
    number: '02',
    title: 'Video ký ức',
    description: 'Ghi lại không chỉ lời nói mà cả ánh mắt, nụ cười, cách họ dừng lại khi nhớ về một ai đó.',
    detail: 'Quay phim tại nhà, trong không gian quen thuộc và thoải mái nhất.',
    image: '/assets/images/video-podcast.svg',
  },
  {
    id: 'ar',
    number: '03',
    title: 'Ảnh sống',
    description: 'Quét bức ảnh cũ bằng điện thoại — nghe lại giọng nói người trong ảnh kể câu chuyện đằng sau.',
    detail: 'Công nghệ AR biến mỗi bức ảnh in thành một cánh cửa về quá khứ.',
    image: '/assets/images/ar-experience.svg',
  },
];

export const ProductsOverview: React.FC = () => {
  return (
    <section className="py-24 md:py-32 paper-texture-dark">
      <div className="container-wide">
        {/* Section intro - asymmetric */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="md:col-span-5"
          >
            <span className="text-ink-muted text-sm tracking-[0.15em] uppercase">
              Ba cách lưu giữ
            </span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="md:col-span-7"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight">
              Mỗi gia đình có một cách riêng để nhớ.{' '}
              <em className="text-ink-faded">Chúng tôi giúp bạn giữ lại.</em>
            </h2>
          </motion.div>
        </div>

        {/* Services list - editorial style */}
        <div className="space-y-16 md:space-y-24">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true, margin: '-100px' }}
              className="group"
            >
              <Link
                to={`${ROUTES.PRODUCTS}#${service.id}`}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start"
              >
                {/* Number */}
                <div className="md:col-span-2">
                  <span className="font-serif text-6xl md:text-7xl text-rust/50 leading-none">
                    {service.number}
                  </span>
                </div>

                {/* Content */}
                <div className="md:col-span-6">
                  <h3 className={cn(
                    'font-serif text-2xl md:text-3xl text-ink mb-4',
                    'group-hover:text-rust transition-colors duration-500'
                  )}>
                    {service.title}
                  </h3>
                  <p className="text-ink-light leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <p className="text-ink-muted text-sm">
                    {service.detail}
                  </p>
                </div>

                {/* Image preview */}
                <div className="md:col-span-4 flex justify-end items-center">
                  <div className={cn(
                    'relative w-24 h-32 bg-cream p-1 pb-3 shadow-soft',
                    'transform group-hover:rotate-0 rotate-3',
                    'transition-transform duration-500 overflow-hidden'
                  )}>
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </Link>

              {/* Divider */}
              {index < services.length - 1 && (
                <div className="divider-line mt-16 md:mt-24" />
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
