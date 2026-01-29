import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/constants/routes';

export const FullscreenLayout: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-film-black">
      {/* Back button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="fixed top-6 left-6 z-50"
      >
        <Link
          to={ROUTES.HOME}
          className={cn(
            'flex items-center gap-2 px-4 py-2',
            'bg-paper/90 text-ink',
            'text-sm tracking-wide',
            'backdrop-blur-sm',
            'hover:bg-paper',
            'transition-all duration-300'
          )}
          aria-label="Quay lại trang chủ"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Quay lại</span>
        </Link>
      </motion.div>

      {/* Main content */}
      <motion.main
        className="relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Outlet />
      </motion.main>
    </div>
  );
};
