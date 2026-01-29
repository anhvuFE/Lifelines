import type { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    slug: 'memoir-book',
    title: 'Sách Hồi Ức',
    subtitle: 'Một cuốn sách kể lại cả một đời người',
    description:
      'Chúng tôi lắng nghe câu chuyện của người thân bạn, ghi lại bằng lời, chỉnh sửa và biên soạn thành một cuốn sách hồi ức đẹp đẽ mà gia đình có thể trân trọng qua nhiều thế hệ.',
    features: [
      'Phỏng vấn chuyên sâu với người thân',
      'Biên tập và chỉnh sửa chuyên nghiệp',
      'Thiết kế sách sang trọng, cao cấp',
      'In ấn chất lượng cao, bền vững',
    ],
    image: '/assets/images/memoir-book.svg',
  },
  {
    id: '2',
    slug: 'video-podcast',
    title: 'Video Podcast',
    subtitle: 'Giữ lại giọng nói – không chỉ là hình ảnh',
    description:
      'Ghi lại những câu chuyện bằng video và audio chất lượng cao. Giọng nói, cử chỉ, nụ cười - tất cả được lưu giữ vĩnh viễn cho thế hệ sau.',
    features: [
      'Quay phim chuyên nghiệp tại nhà',
      'Thu âm chất lượng studio',
      'Dựng phim và hậu kỳ tinh tế',
      'Lưu trữ đám mây vĩnh viễn',
    ],
    image: '/assets/images/video-podcast.svg',
  },
  {
    id: '3',
    slug: 'ar-experience',
    title: 'Trải Nghiệm AR',
    subtitle: 'Chạm vào ký ức bằng công nghệ',
    description:
      'Quét một bức ảnh cũ và nghe lại giọng nói của người thân yêu. Công nghệ thực tế tăng cường mang ký ức sống lại ngay trong tầm tay.',
    features: [
      'Quét ảnh bằng điện thoại',
      'Phát audio tự động',
      'Không cần cài đặt ứng dụng',
      'Hoạt động với mọi ảnh in',
    ],
    image: '/assets/images/ar-experience.svg',
  },
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((p) => p.slug === slug);
};
