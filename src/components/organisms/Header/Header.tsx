import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setScrolled, setMobileMenuOpen } from '@/store/slices/uiSlice';
import { Navigation } from './Navigation';
import { MobileMenu } from './MobileMenu';
import { ROUTES } from '@/constants/routes';

export const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isScrolled, isMobileMenuOpen } = useAppSelector((state) => state.ui);

  useEffect(() => {
    const handleScroll = () => {
      dispatch(setScrolled(window.scrollY > 80));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dispatch]);

  const handleToggleMenu = () => {
    dispatch(setMobileMenuOpen(!isMobileMenuOpen));
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50',
          'transition-all duration-700 ease-out',
          isScrolled
            ? 'bg-paper/95 backdrop-blur-sm shadow-soft py-3'
            : 'bg-transparent py-6'
        )}
      >
        <div className="container-wide">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              to={ROUTES.HOME}
              className="relative z-10 group"
              aria-label="Lifelines - Trang chủ"
            >
              <span className="font-serif text-2xl md:text-3xl text-ink tracking-tight">
                Lifelines
              </span>
              <span className="block text-[0.65rem] text-ink-muted tracking-[0.2em] uppercase mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                ký ức gia đình
              </span>
            </Link>

            {/* Desktop Navigation */}
            <Navigation className="hidden md:flex" />

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={handleToggleMenu}
              className={cn(
                'md:hidden relative z-10 p-2 -mr-2',
                'text-ink hover:text-ink-light',
                'transition-colors duration-300'
              )}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <motion.span
                  className="block h-0.5 bg-current origin-center"
                  animate={isMobileMenuOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="block h-0.5 bg-current"
                  animate={isMobileMenuOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="block h-0.5 bg-current origin-center"
                  animate={isMobileMenuOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && <MobileMenu />}
      </AnimatePresence>
    </>
  );
};
