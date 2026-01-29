import { useRef, useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  play,
  pause,
  setCurrentTime,
  setDuration,
  setCurrentTrack,
} from '@/store/slices/audioSlice';
import type { AudioTrack } from '@/types';

export function useAudioPlayer() {
  const dispatch = useAppDispatch();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { isPlaying, currentTrack, volume, isMuted, currentTime } = useAppSelector(
    (state) => state.audio
  );

  // Initialize audio element
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = 'metadata';
    }

    const audio = audioRef.current;

    const handleLoadedMetadata = () => {
      dispatch(setDuration(audio.duration));
    };

    const handleTimeUpdate = () => {
      dispatch(setCurrentTime(audio.currentTime));
    };

    const handleEnded = () => {
      dispatch(pause());
      dispatch(setCurrentTime(0));
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [dispatch]);

  // Update audio source when track changes
  useEffect(() => {
    if (audioRef.current && currentTrack) {
      audioRef.current.src = currentTrack.src;
      audioRef.current.load();
    }
  }, [currentTrack]);

  // Control playback
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => {
          dispatch(pause());
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, dispatch]);

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const loadTrack = useCallback(
    (track: AudioTrack) => {
      dispatch(setCurrentTrack(track));
    },
    [dispatch]
  );

  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      dispatch(pause());
    } else {
      dispatch(play());
    }
  }, [isPlaying, dispatch]);

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      dispatch(setCurrentTime(time));
    }
  }, [dispatch]);

  const seekByPercent = useCallback(
    (percent: number) => {
      if (audioRef.current && audioRef.current.duration) {
        const time = (percent / 100) * audioRef.current.duration;
        seek(time);
      }
    },
    [seek]
  );

  return {
    audioRef,
    isPlaying,
    currentTrack,
    currentTime,
    volume,
    isMuted,
    loadTrack,
    togglePlayPause,
    seek,
    seekByPercent,
  };
}
