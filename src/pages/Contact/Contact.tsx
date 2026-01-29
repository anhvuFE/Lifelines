import { useCallback, type FormEvent, type ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  updateFormField,
  submitStart,
  submitSuccess,
  submitFailure,
  resetForm,
} from '@/store/slices/contactSlice';
import type { ContactFormData } from '@/types';

const Contact: React.FC = () => {
  const dispatch = useAppDispatch();
  const { formData, status, errorMessage } = useAppSelector((state) => state.contact);

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      dispatch(updateFormField({ field: name as keyof ContactFormData, value }));
    },
    [dispatch]
  );

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      dispatch(submitStart());

      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        dispatch(submitSuccess());
        setTimeout(() => dispatch(resetForm()), 3000);
      } catch {
        dispatch(submitFailure('Có lỗi xảy ra. Vui lòng thử lại.'));
      }
    },
    [dispatch]
  );

  const inputStyles = cn(
    'w-full px-0 py-3',
    'bg-transparent border-0 border-b border-sepia/30',
    'text-ink placeholder-ink-muted',
    'focus:outline-none focus:border-ink',
    'transition-colors duration-300'
  );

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
              Liên hệ
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.1] mb-8">
              Hãy kể cho chúng tôi{' '}
              <em className="text-ink-faded">về người bạn yêu thương</em>
            </h1>
            <p className="text-ink-light text-lg leading-relaxed">
              Chúng tôi sẽ liên hệ lại trong vòng 24 giờ để bắt đầu cuộc trò chuyện.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form & Info */}
      <section className="py-24 md:py-32 paper-texture-dark">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 text-center"
                >
                  <h2 className="font-serif text-3xl text-ink mb-4">
                    Cảm ơn bạn
                  </h2>
                  <p className="text-ink-light">
                    Chúng tôi đã nhận được tin nhắn và sẽ liên hệ lại sớm.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <label htmlFor="name" className="text-ink-muted text-sm block mb-2">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={inputStyles}
                      placeholder="Nguyễn Văn A"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label htmlFor="email" className="text-ink-muted text-sm block mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={inputStyles}
                        placeholder="email@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="text-ink-muted text-sm block mb-2">
                        Số điện thoại
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={inputStyles}
                        placeholder="0901 234 567"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="text-ink-muted text-sm block mb-2">
                      Bạn muốn lưu giữ ký ức của ai? *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className={cn(inputStyles, 'resize-none')}
                      placeholder="Kể cho chúng tôi nghe về người thân bạn muốn lưu giữ ký ức..."
                    />
                  </div>

                  {status === 'error' && errorMessage && (
                    <div className="text-rust text-sm">
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className={cn(
                      'inline-flex items-center gap-3',
                      'px-8 py-4 rounded',
                      'bg-rust',
                      'text-sm tracking-wide font-medium',
                      'hover:bg-rust/90',
                      'disabled:opacity-50',
                      'transition-all duration-300',
                      'shadow-md hover:shadow-lg'
                    )}
                    style={{ color: '#FFFEF9' }}
                  >
                    {status === 'submitting' ? 'Đang gửi...' : 'Gửi tin nhắn'}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="lg:col-span-5"
            >
              <div className="space-y-10">
                <div>
                  <h3 className="text-ink-muted text-sm tracking-[0.15em] uppercase mb-4">
                    Email
                  </h3>
                  <a
                    href="mailto:hello@lifelines.vn"
                    className="text-ink text-lg hover:text-rust transition-colors"
                  >
                    hello@lifelines.vn
                  </a>
                </div>

                <div>
                  <h3 className="text-ink-muted text-sm tracking-[0.15em] uppercase mb-4">
                    Điện thoại
                  </h3>
                  <a
                    href="tel:+84901234567"
                    className="text-ink text-lg hover:text-rust transition-colors"
                  >
                    +84 901 234 567
                  </a>
                </div>

                <div>
                  <h3 className="text-ink-muted text-sm tracking-[0.15em] uppercase mb-4">
                    Địa chỉ
                  </h3>
                  <p className="text-ink-light leading-relaxed">
                    Quận 1, TP. Hồ Chí Minh
                    <br />
                    <span className="text-ink-muted text-sm">
                      (Chúng tôi đến gặp bạn, không cần đến văn phòng)
                    </span>
                  </p>
                </div>

                {/* Note */}
                <div className="pt-8 border-t border-sepia/20">
                  <p className="text-ink-faded font-serif italic leading-relaxed">
                    "Cuộc gặp đầu tiên luôn miễn phí. Chúng tôi muốn nghe câu chuyện
                    của bạn trước khi nói về chi phí."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
