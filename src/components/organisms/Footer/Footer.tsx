import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-paper border-t border-sepia/20">
      <div className="container-wide">
        {/* Main content */}
        <div className="py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link to={ROUTES.HOME} className="inline-block mb-5">
                <span className="font-serif text-2xl text-ink">
                  Lifelines
                </span>
              </Link>
              <p className="text-ink-light leading-relaxed max-w-md">
                Lưu giữ những khoảnh khắc, những giọng nói, những câu chuyện —
                để thế hệ sau luôn được chạm vào nguồn cội.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-serif text-ink mb-5">Khám phá</h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    to={ROUTES.PRODUCTS}
                    className="text-ink-muted hover:text-rust transition-colors"
                  >
                    Dịch vụ
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.PROCESS}
                    className="text-ink-muted hover:text-rust transition-colors"
                  >
                    Quy trình
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.ABOUT}
                    className="text-ink-muted hover:text-rust transition-colors"
                  >
                    Về chúng tôi
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.EXPERIENCE}
                    className="text-ink-muted hover:text-rust transition-colors"
                  >
                    Trải nghiệm
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-serif text-ink mb-5">Liên hệ</h4>
              <ul className="space-y-3 text-ink-muted">
                <li>
                  <a
                    href="mailto:hello@lifelines.vn"
                    className="hover:text-rust transition-colors"
                  >
                    hello@lifelines.vn
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+84901234567"
                    className="hover:text-rust transition-colors"
                  >
                    +84 901 234 567
                  </a>
                </li>
                <li>TP. Hồ Chí Minh, Việt Nam</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-sepia/20 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-ink-muted text-sm">
            © {currentYear} Lifelines. Giữ gìn ký ức gia đình.
          </p>
          <div className="flex gap-6 text-sm text-ink-muted">
            <Link to="/privacy" className="hover:text-rust transition-colors">
              Chính sách
            </Link>
            <Link to="/terms" className="hover:text-rust transition-colors">
              Điều khoản
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
