import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Heading, Paragraph, Button, Icon, Spacer } from '@/components/atoms';
import { ROUTES } from '@/constants/routes';
import { products } from '@/data/products';
import { fadeInLeft, fadeInRight } from '@/features/animations/variants/fadeVariants';

export const ARExperienceSection: React.FC = () => {
  const product = products.find((p) => p.slug === 'ar-experience');
  if (!product) return null;

  return (
    <section id="ar-experience" className="py-24 md:py-32 bg-beige-100 scroll-mt-24">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image placeholder */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className={cn(
              'aspect-[4/3] rounded-2xl',
              'bg-gradient-to-br from-beige-200 to-beige-300',
              'flex items-center justify-center',
              'shadow-xl'
            )}
          >
            <Icon name="sparkles" size="xl" className="w-24 h-24 text-wood-brown/30" />
          </motion.div>

          {/* Content */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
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

            <Spacer size="xl" />

            <Link to={ROUTES.EXPERIENCE}>
              <Button>
                Trải nghiệm mẫu
                <Icon name="arrow-right" size="sm" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
