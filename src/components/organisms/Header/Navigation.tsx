import { NavLink } from 'react-router-dom';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/constants/routes';

interface NavigationProps {
  className?: string;
}

const navItems = [
  { label: 'Trang chủ', path: ROUTES.HOME },
  { label: 'Dịch vụ', path: ROUTES.PRODUCTS },
  { label: 'Quy trình', path: ROUTES.PROCESS },
  { label: 'Câu chuyện', path: ROUTES.ABOUT },
  { label: 'Liên hệ', path: ROUTES.CONTACT },
];

export const Navigation: React.FC<NavigationProps> = ({ className }) => {
  return (
    <nav className={cn('items-center gap-1', className)} aria-label="Menu chính">
      <ul className="flex items-center gap-8">
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'relative py-1',
                  'text-sm tracking-wide',
                  'transition-colors duration-300',
                  isActive
                    ? 'text-ink'
                    : 'text-ink-muted hover:text-ink'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-px bg-ink/30" />
                  )}
                </>
              )}
            </NavLink>
          </li>
        ))}

        {/* CTA */}
        <li>
          <NavLink
            to={ROUTES.EXPERIENCE}
            className={cn(
              'ml-4 px-4 py-2',
              'text-sm tracking-wide',
              'border border-ink/20 rounded-[2px]',
              'text-ink hover:bg-ink hover:text-paper',
              'transition-all duration-300'
            )}
          >
            Trải nghiệm
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};
