import type { Testimonial } from '@/types';

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote:
      'Khi ba mất, tôi tưởng đã mất đi tất cả. Nhưng bây giờ, mỗi khi quét tấm ảnh cũ và nghe lại giọng ba kể chuyện, tôi cảm thấy ba vẫn ở đây, bên cạnh mình.',
    author: 'Nguyễn Thanh Hà',
    relation: 'Con gái',
    image: '/assets/images/testimonial-1.svg',
  },
  {
    id: '2',
    quote:
      'Cuốn sách hồi ức của mẹ là món quà quý giá nhất mà tôi có thể để lại cho con cháu. Những câu chuyện của bà sẽ được lưu truyền mãi mãi.',
    author: 'Trần Minh Đức',
    relation: 'Con trai',
    image: '/assets/images/testimonial-2.svg',
  },
  {
    id: '3',
    quote:
      'Lifelines đã giúp tôi giữ lại những khoảnh khắc cuối cùng với ông ngoại. Giọng nói ấm áp của ông, nụ cười hiền từ - tất cả vẫn còn đây.',
    author: 'Lê Thị Mai',
    relation: 'Cháu gái',
    image: '/assets/images/testimonial-3.svg',
  },
];
