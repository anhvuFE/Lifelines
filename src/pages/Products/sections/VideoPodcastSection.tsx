import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Heading, Paragraph, Icon, Spacer } from '@/components/atoms';
import { products } from '@/data/products';
import { fadeInLeft, fadeInRight } from '@/features/animations/variants/fadeVariants';

export const VideoPodcastSection: React.FC = () => {
  const product = products.find((p) => p.slug === 'video-podcast');
  if (!product) return null;

  return (
    <section id="video-podcast" className="py-24 md:py-32 bg-beige-50 scroll-mt-24">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content - reversed order on desktop */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:order-1"
          >
            <Heading as="h2">{product.title}</Heading>
            <Spacer size="sm" />
            <Paragraph size="lg" className="text-wood-brown font-medium">
              {product.subtitle}
            </Paragraph>

            <Spacer size="lg" />

            <Paragraph className="text-warm-gray-600">{product.description}</Paragraph>

            <Spacer size="lg" />

            <ul className="space-y-4">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span
                    className={cn(
                      'mt-1 w-5 h-5 rounded-full',
                      'bg-wood-brown/10 flex items-center justify-center flex-shrink-0'
                    )}
                  >
                    <span className="w-2 h-2 rounded-full bg-wood-brown" />
                  </span>
                  <Paragraph size="sm" className="text-warm-gray-700">
                    {feature}
                  </Paragraph>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Image placeholder */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className={cn(
              'aspect-[4/3] rounded-2xl lg:order-2',
              'bg-gradient-to-br from-beige-200 to-beige-300',
              'flex items-center justify-center',
              'shadow-xl'
            )}
          >
            <Icon name="video" size="xl" className="w-24 h-24 text-wood-brown/30" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
