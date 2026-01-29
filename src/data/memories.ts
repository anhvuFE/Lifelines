import type { Memory } from '@/types';

export const sampleMemories: Memory[] = [
  {
    id: '1',
    title: 'Tuổi Thơ',
    year: '1955',
    description:
      'Những năm tháng tuổi thơ ở làng quê, chạy chơi bên bờ sông, hái ổi trong vườn nhà bà ngoại.',
    image: '/assets/images/memory-1.svg',
    audio: {
      id: 'audio-1',
      title: 'Kể về tuổi thơ',
      src: '/assets/audio/memory-1.mp3',
      transcript:
        'Hồi đó, quê mình còn nghèo lắm. Mỗi sáng, ba má đi làm đồng sớm, tôi phải ở nhà trông em. Nhưng vui lắm, chiều nào cũng chạy ra sông tắm với đám bạn...',
    },
  },
  {
    id: '2',
    title: 'Thời Học Sinh',
    year: '1968',
    description:
      'Năm tháng học sinh với những lá thư tay, những chiều tan trường và những ước mơ tuổi trẻ.',
    image: '/assets/images/memory-2.svg',
    audio: {
      id: 'audio-2',
      title: 'Kể về thời học sinh',
      src: '/assets/audio/memory-2.mp3',
      transcript:
        'Thời đó học trong trường làng, mỗi sáng đi bộ mấy cây số đường đất. Sách vở quý lắm, phải giữ gìn cẩn thận...',
    },
  },
  {
    id: '3',
    title: 'Tình Yêu',
    year: '1975',
    description:
      'Câu chuyện tình yêu thời chiến tranh, những lá thư gửi từ chiến trường và niềm hy vọng vào ngày mai.',
    image: '/assets/images/memory-3.svg',
    audio: {
      id: 'audio-3',
      title: 'Kể về tình yêu',
      src: '/assets/audio/memory-3.mp3',
      transcript:
        'Gặp mẹ con lần đầu ở hội làng, hồi đó bà còn trẻ lắm, đẹp nhất xóm. Tôi phải viết ba bốn lá thư mới được gật đầu...',
    },
  },
  {
    id: '4',
    title: 'Gia Đình',
    year: '1985',
    description:
      'Những năm tháng xây dựng tổ ấm, nuôi con khôn lớn và những niềm vui giản dị của cuộc sống.',
    image: '/assets/images/memory-4.svg',
    audio: {
      id: 'audio-4',
      title: 'Kể về gia đình',
      src: '/assets/audio/memory-4.mp3',
      transcript:
        'Ngày sinh con đầu lòng, vui mà lo lắng. Thời đó khó khăn, nhưng nhìn con ngủ, thấy mọi vất vả đều đáng...',
    },
  },
  {
    id: '5',
    title: 'Hiện Tại',
    year: '2020',
    description:
      'Nhìn lại một đời người, những bài học, những điều ước và thông điệp muốn gửi lại cho thế hệ sau.',
    image: '/assets/images/memory-5.svg',
    audio: {
      id: 'audio-5',
      title: 'Thông điệp cho con cháu',
      src: '/assets/audio/memory-5.mp3',
      transcript:
        'Ông muốn các con, các cháu luôn nhớ, dù cuộc sống có khó khăn thế nào, gia đình là quan trọng nhất. Hãy yêu thương nhau...',
    },
  },
];
