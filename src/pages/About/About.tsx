import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/constants/routes';

const About: React.FC = () => {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 paper-texture">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-ink-muted text-sm tracking-[0.15em] uppercase block mb-6">
              Câu chuyện của chúng tôi
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.1]">
              Bắt đầu từ một{' '}
              <em className="text-ink-faded">nỗi tiếc nuối</em>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 md:py-32 paper-texture-dark">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            {/* Main story */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              <div className="prose prose-lg max-w-none">
                <p className="text-ink-light leading-relaxed text-lg mb-6">
                  Năm 2019, bà ngoại mình mất. Bà là người hay kể chuyện nhất nhà —
                  chuyện thời chiến, chuyện gặp ông, chuyện sinh mẹ giữa mùa lũ.
                  Mình đã nghe những câu chuyện ấy cả trăm lần.
                </p>
                <p className="text-ink-light leading-relaxed text-lg mb-6">
                  Nhưng khi bà mất, mình nhận ra: mình không nhớ chính xác bà kể như thế nào.
                  Cách bà dừng lại giữa câu. Giọng bà run khi nhắc đến ông ngoại.
                  Nụ cười bà khi kể chuyện hồi trẻ.
                </p>
                <p className="text-ink-light leading-relaxed text-lg mb-6">
                  Tất cả đã mất. Mình chỉ còn ký ức mờ nhạt về những câu chuyện ấy.
                </p>
                <p className="text-ink leading-relaxed text-lg mb-6 font-medium">
                  Lifelines ra đời từ nỗi tiếc nuối đó. Để những gia đình khác không phải
                  trải qua cảm giác này.
                </p>
              </div>
            </motion.div>

            {/* Photo placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="lg:col-span-5"
            >
              <div className="bg-cream p-3 pb-12 shadow-photo transform rotate-2">
                <div className="aspect-[4/5] bg-sepia/20 flex items-end justify-center pb-4">
                  <span className="font-serif italic text-ink-muted text-sm">
                    Bà ngoại, 1965
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 md:py-32 paper-texture">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-ink mb-8">
              Chúng tôi tin vào điều gì?
            </h2>

            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-xl text-ink mb-2">
                  Mỗi cuộc đời đều đáng được kể lại
                </h3>
                <p className="text-ink-light leading-relaxed">
                  Không cần là người nổi tiếng hay làm việc gì phi thường.
                  Chỉ cần sống, yêu thương, và có những câu chuyện của riêng mình.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl text-ink mb-2">
                  Giọng nói quan trọng hơn lời nói
                </h3>
                <p className="text-ink-light leading-relaxed">
                  Không chỉ là những gì họ kể, mà còn là cách họ kể.
                  Chúng tôi giữ lại cả hai.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl text-ink mb-2">
                  Ký ức là di sản
                </h3>
                <p className="text-ink-light leading-relaxed">
                  Những câu chuyện của ông bà, cha mẹ — đó là di sản quý giá nhất
                  mà họ để lại. Chúng tôi giúp bạn giữ gìn di sản ấy.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-sepia/20">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <p className="font-serif text-2xl md:text-3xl text-ink italic leading-relaxed mb-10">
              "Đừng để những câu chuyện của người thân trở thành
              những ký ức mờ nhạt."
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
              Liên hệ với chúng tôi
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;
