import type { ProcessStep } from '@/types';

export const processSteps: ProcessStep[] = [
  {
    id: '1',
    number: 1,
    title: 'Lắng Nghe',
    description:
      'Chúng tôi bắt đầu bằng việc lắng nghe. Những cuộc trò chuyện sâu sắc, những câu hỏi nhẹ nhàng giúp mở ra những ký ức quý giá nhất.',
    icon: 'heart',
  },
  {
    id: '2',
    number: 2,
    title: 'Ghi Lại',
    description:
      'Từng lời kể, từng giọng nói, từng nụ cười được ghi lại cẩn thận bằng thiết bị chuyên nghiệp, đảm bảo chất lượng cao nhất.',
    icon: 'video',
  },
  {
    id: '3',
    number: 3,
    title: 'Biên Tập',
    description:
      'Đội ngũ biên tập của chúng tôi chắt lọc và sắp xếp những câu chuyện thành một dòng chảy mượt mà, giữ nguyên tính chân thực.',
    icon: 'book',
  },
  {
    id: '4',
    number: 4,
    title: 'Lưu Giữ',
    description:
      'Ký ức được lưu giữ dưới nhiều hình thức: sách in, video, audio, và trải nghiệm AR - để thế hệ sau luôn có thể chạm vào.',
    icon: 'sparkles',
  },
];
