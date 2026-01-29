import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/constants/routes';

const NotFound: React.FC = () => {
  return (
    <section className="min-h-[80vh] flex items-center justify-center paper-texture py-24">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-lg mx-auto text-center"
        >
          <span className="font-serif text-9xl text-sepia/30 leading-none block mb-8">
            404
          </span>

          <h1 className="font-serif text-3xl text-ink mb-4">
            Trang không tìm thấy
          </h1>

          <p className="text-ink-light mb-10">
            Có vẻ như trang bạn đang tìm không tồn tại hoặc đã được di chuyển.
          </p>

          <Link
            to={ROUTES.HOME}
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
            Về trang chủ
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default NotFound;
