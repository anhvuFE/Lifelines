import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/constants/routes';

const services = [
  {
    id: 'memoir',
    title: 'Sách hồi ức',
    subtitle: 'Một cuốn sách, một đời người',
    description: `Chúng tôi ngồi lại với người thân của bạn — uống trà, trò chuyện, lắng nghe.
    Từ những câu chuyện rời rạc ấy, chúng tôi viết nên một cuốn sách. Không phải tiểu sử khô khan,
    mà là những mẩu đời được kể bằng chính giọng của họ.`,
    details: [
      'Phỏng vấn sâu (3-5 buổi, mỗi buổi 2 tiếng)',
      'Biên tập và viết lại giữ nguyên giọng kể',
      'Thiết kế sách theo phong cách gia đình',
      'In ấn chất lượng cao, bìa cứng',
      'Số lượng: 5-10 cuốn (có thể in thêm)',
    ],
  },
  {
    id: 'video',
    title: 'Video ký ức',
    subtitle: 'Giữ lại không chỉ lời nói',
    description: `Có những thứ sách không giữ được: ánh mắt khi nhắc đến ai, cách dừng lại
    giữa câu để nhớ, nụ cười khi kể chuyện ngày xưa. Video giữ được tất cả.`,
    details: [
      'Quay tại nhà, trong không gian quen thuộc',
      'Thiết bị chuyên nghiệp, ánh sáng tự nhiên',
      'Dựng phim thành các tập ngắn (5-15 phút)',
      'Lưu trữ đám mây vĩnh viễn',
      'USB và link download cho gia đình',
    ],
  },
  {
    id: 'ar',
    title: 'Ảnh sống (AR)',
    subtitle: 'Quét ảnh, nghe giọng nói',
    description: `Bạn có một bức ảnh cũ — ông bà ngồi trước hiên nhà năm 75. Giờ, chỉ cần
    đưa điện thoại lên quét, giọng ông vang lên kể về ngày ấy. Công nghệ, nhưng rất đỗi con người.`,
    details: [
      'Ghi âm câu chuyện đằng sau mỗi bức ảnh',
      'Tạo mã QR/AR cho ảnh in',
      'Quét bằng camera điện thoại, không cần app',
      'Hoạt động với mọi ảnh in (album, treo tường)',
      'Cập nhật thêm ảnh và audio sau này',
    ],
  },
];

const Products: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [location.hash]);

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
              Dịch vụ
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.1] mb-8">
              Ba cách để{' '}
              <em className="text-ink-faded">giữ lại</em>
            </h1>
            <p className="text-ink-light text-lg leading-relaxed">
              Mỗi gia đình khác nhau, mỗi câu chuyện khác nhau.
              Chúng tôi có nhiều cách để giúp bạn lưu giữ.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={cn(
            'py-24 md:py-32 scroll-mt-24',
            index % 2 === 0 ? 'paper-texture-dark' : 'paper-texture'
          )}
        >
          <div className="container-wide">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
              {/* Content */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={cn(
                  'lg:col-span-7',
                  index % 2 === 1 && 'lg:order-2'
                )}
              >
                <span className="font-serif text-7xl text-sepia/30 leading-none block mb-6">
                  0{index + 1}
                </span>
                <h2 className="font-serif text-3xl md:text-4xl text-ink mb-2">
                  {service.title}
                </h2>
                <p className="text-ink-faded font-serif italic text-xl mb-8">
                  {service.subtitle}
                </p>
                <p className="text-ink-light leading-relaxed whitespace-pre-line mb-10">
                  {service.description}
                </p>

                <ul className="space-y-3">
                  {service.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3 text-ink-light">
                      <span className="w-1.5 h-1.5 rounded-full bg-sepia mt-2.5 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Visual placeholder */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className={cn(
                  'lg:col-span-5',
                  index % 2 === 1 && 'lg:order-1'
                )}
              >
                <div
                  className={cn(
                    'aspect-[4/5] bg-cream p-3 pb-12 shadow-photo',
                    index % 2 === 0 ? 'rotate-2' : '-rotate-2'
                  )}
                >
                  <div className="w-full h-full bg-sepia/20 flex items-end justify-center pb-4">
                    <span className="font-serif italic text-ink-muted text-sm">
                      {service.title}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 md:py-32 bg-sepia/20">
        <div className="container-wide text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-4xl text-ink mb-6">
              Bạn muốn bắt đầu?
            </h2>
            <p className="text-ink-light mb-10 max-w-md mx-auto">
              Hãy liên hệ với chúng tôi. Chúng tôi sẽ tư vấn cách phù hợp nhất cho gia đình bạn.
            </p>
            <Link
              to={ROUTES.CONTACT}
              className={cn(
                'inline-flex items-center gap-3',
                'px-8 py-4 rounded',
                'bg-rust',
                'text-sm tracking-wide font-medium',
                'hover:bg-rust/90',
                'transition-colors duration-300',
                'shadow-md hover:shadow-lg'
              )}
              style={{ color: '#FFFEF9' }}
            >
              Liên hệ tư vấn
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Products;
