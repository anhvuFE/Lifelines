import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { pause, setCurrentTrack, play } from '@/store/slices/audioSlice';
import { useAudioPlayer, formatTime } from '@/features/audio';

const memories = [
  {
    id: '1',
    year: '1955',
    title: 'Tuổi thơ',
    location: 'Làng quê miền Trung',
    transcript: 'Hồi đó quê mình nghèo lắm. Mỗi sáng ba má đi làm đồng sớm, tôi ở nhà trông em. Nhưng vui lắm con ơi, chiều nào cũng ra sông tắm với đám bạn. Cái thời ấy tuy thiếu thốn mà sao thấy bình yên quá.',
    audio: { id: 'audio-1', title: 'Tuổi thơ', src: '/assets/audio/memory-1.mp3' },
  },
  {
    id: '2',
    year: '1968',
    title: 'Thời học sinh',
    location: 'Trường làng',
    transcript: 'Thời đó học trong trường làng, mỗi sáng đi bộ mấy cây số đường đất. Sách vở quý lắm, phải giữ gìn cẩn thận. Thầy cô nghiêm khắc nhưng thương học trò.',
    audio: { id: 'audio-2', title: 'Học sinh', src: '/assets/audio/memory-2.mp3' },
  },
  {
    id: '3',
    year: '1975',
    title: 'Tình yêu',
    location: 'Hội làng',
    transcript: 'Gặp mẹ con lần đầu ở hội làng, hồi đó bà còn trẻ lắm, đẹp nhất xóm. Tôi phải viết ba bốn lá thư mới được bà gật đầu. Mỗi lá thư tôi viết cả tuần, sửa đi sửa lại.',
    audio: { id: 'audio-3', title: 'Tình yêu', src: '/assets/audio/memory-3.mp3' },
  },
  {
    id: '4',
    year: '1985',
    title: 'Gia đình',
    location: 'Ngôi nhà nhỏ',
    transcript: 'Ngày sinh con đầu lòng, vui mà lo lắng. Thời đó khó khăn lắm, nhưng nhìn con ngủ, thấy mọi vất vả đều đáng. Ông ước gì ông còn sống để thấy con cháu lớn khôn.',
    audio: { id: 'audio-4', title: 'Gia đình', src: '/assets/audio/memory-4.mp3' },
  },
  {
    id: '5',
    year: '2020',
    title: 'Lời nhắn',
    location: 'Hiện tại',
    transcript: 'Ông muốn các con, các cháu luôn nhớ, dù cuộc sống có khó khăn thế nào, gia đình là quan trọng nhất. Hãy yêu thương nhau, giữ gìn truyền thống gia đình ta.',
    audio: { id: 'audio-5', title: 'Lời nhắn', src: '/assets/audio/memory-5.mp3' },
  },
];

const SampleExperience: React.FC = () => {
  const dispatch = useAppDispatch();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMemory = memories[activeIndex];
  const { duration } = useAppSelector((state) => state.audio);
  const { isPlaying, currentTime, togglePlayPause, seek } = useAudioPlayer();

  // Load track when memory changes
  useEffect(() => {
    dispatch(setCurrentTrack(activeMemory.audio));
  }, [activeIndex, activeMemory.audio, dispatch]);

  // Cleanup
  useEffect(() => {
    return () => {
      dispatch(pause());
    };
  }, [dispatch]);

  const handlePrev = useCallback(() => {
    if (activeIndex > 0) {
      setActiveIndex((i) => i - 1);
    }
  }, [activeIndex]);

  const handleNext = useCallback(() => {
    if (activeIndex < memories.length - 1) {
      setActiveIndex((i) => i + 1);
    }
  }, [activeIndex]);

  const handlePlay = useCallback(() => {
    if (!isPlaying) {
      dispatch(play());
    }
    togglePlayPause();
  }, [isPlaying, togglePlayPause, dispatch]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === ' ') {
        e.preventDefault();
        handlePlay();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext, handlePlay]);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="min-h-screen bg-film-black text-paper flex flex-col">
      {/* Header info */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="pt-24 pb-8 px-6 text-center"
      >
        <p className="text-sepia/60 text-sm tracking-[0.15em] uppercase mb-2">
          Hành trình ký ức
        </p>
        <h1 className="font-serif text-2xl md:text-3xl text-cream">
          Ông Nguyễn Văn An
        </h1>
        <p className="text-sepia/40 text-sm mt-1">1940 - 2022</p>
      </motion.div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-8">
        {/* Photo frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-full max-w-md"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMemory.id}
              initial={{ opacity: 0, rotateY: -10 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 10 }}
              transition={{ duration: 0.6 }}
              className="bg-cream p-3 pb-16 shadow-2xl"
              style={{ transform: 'perspective(1000px)' }}
            >
              {/* Photo placeholder */}
              <div className="aspect-[4/5] bg-sepia/30 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif text-ink-muted italic text-4xl">
                    {activeMemory.year}
                  </span>
                </div>
                {/* Film grain overlay */}
                <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-gradient-to-br from-transparent via-sepia to-transparent" />
              </div>

              {/* Caption */}
              <div className="absolute bottom-4 left-3 right-3">
                <p className="font-serif text-ink text-sm">
                  {activeMemory.title}
                </p>
                <p className="text-ink-muted text-xs">
                  {activeMemory.location}, {activeMemory.year}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          <button
            onClick={handlePrev}
            disabled={activeIndex === 0}
            className={cn(
              'absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full',
              'p-4 text-sepia/50 hover:text-sepia',
              'disabled:opacity-30 disabled:cursor-not-allowed',
              'transition-colors duration-300'
            )}
            aria-label="Ký ức trước"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={handleNext}
            disabled={activeIndex === memories.length - 1}
            className={cn(
              'absolute right-0 top-1/2 -translate-y-1/2 translate-x-full',
              'p-4 text-sepia/50 hover:text-sepia',
              'disabled:opacity-30 disabled:cursor-not-allowed',
              'transition-colors duration-300'
            )}
            aria-label="Ký ức sau"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </motion.div>

        {/* Timeline dots */}
        <div className="flex items-center gap-3 mt-8">
          {memories.map((memory, index) => (
            <button
              key={memory.id}
              onClick={() => setActiveIndex(index)}
              className={cn(
                'transition-all duration-300',
                index === activeIndex
                  ? 'w-8 h-2 bg-sepia rounded-full'
                  : 'w-2 h-2 bg-sepia/30 rounded-full hover:bg-sepia/50'
              )}
              aria-label={`Đến ${memory.title}`}
            />
          ))}
        </div>

        {/* Audio player */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="w-full max-w-md mt-10"
        >
          <div className="bg-film-shadow/50 backdrop-blur-sm rounded-lg p-5">
            {/* Play button and progress */}
            <div className="flex items-center gap-4 mb-4">
              <button
                onClick={handlePlay}
                className={cn(
                  'w-12 h-12 rounded-full',
                  'bg-sepia text-film-black',
                  'flex items-center justify-center',
                  'hover:bg-sepia-dark',
                  'transition-colors duration-300'
                )}
                aria-label={isPlaying ? 'Tạm dừng' : 'Phát'}
              >
                {isPlaying ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              {/* Progress bar */}
              <div className="flex-1">
                <div
                  className="h-1 bg-sepia/20 rounded-full cursor-pointer"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const percent = (e.clientX - rect.left) / rect.width;
                    seek(percent * duration);
                  }}
                >
                  <div
                    className="h-full bg-sepia rounded-full transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1 text-xs text-sepia/50">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            </div>

            {/* Transcript */}
            <AnimatePresence mode="wait">
              <motion.p
                key={activeMemory.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="font-serif text-cream/80 italic text-sm leading-relaxed"
              >
                "{activeMemory.transcript}"
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Footer hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="text-center text-sepia/30 text-xs pb-6"
      >
        Dùng phím mũi tên hoặc Space để điều khiển
      </motion.p>
    </div>
  );
};

export default SampleExperience;
