import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { useAppDispatch } from '@/store/hooks';
import { setMobileMenuOpen } from '@/store/slices/uiSlice';
import { ROUTES } from '@/constants/routes';

const navItems = [
  { label: 'Trang chủ', path: ROUTES.HOME },
  { label: 'Dịch vụ', path: ROUTES.PRODUCTS },
  { label: 'Trải nghiệm', path: ROUTES.EXPERIENCE },
  { label: 'Quy trình', path: ROUTES.PROCESS },
  { label: 'Câu chuyện', path: ROUTES.ABOUT },
  { label: 'Liên hệ', path: ROUTES.CONTACT },
];

export const MobileMenu: React.FC = () => {
  const dispatch = useAppDispatch();

  const handleClose = () => {
    dispatch(setMobileMenuOpen(false));
  };

  return (
    <motion.div
      id="mobile-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        'fixed inset-0 z-40 md:hidden',
        'bg-paper pt-24'
      )}
    >
      <nav className="container-wide" aria-label="Menu di động">
        <ul className="space-y-1">
          {navItems.map((item, index) => (
            <motion.li
              key={item.path}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
            >
              <NavLink
                to={item.path}
                onClick={handleClose}
                className={({ isActive }) =>
                  cn(
                    'block py-4',
                    'font-serif text-3xl',
                    'border-b border-sepia/20',
                    'transition-colors duration-300',
                    isActive
                      ? 'text-ink'
                      : 'text-ink-muted hover:text-ink'
                  )
                }
              >
                {item.label}
              </NavLink>
            </motion.li>
          ))}
        </ul>

        {/* Decorative element */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-ink-muted text-sm font-serif italic"
        >
          "Mỗi bức ảnh là một câu chuyện..."
        </motion.div>
      </nav>
    </motion.div>
  );
};
