import { useEffect, useRef } from 'react';
import type { AudioTrack } from '@/types';

/**
 * Preload audio files metadata for faster playback
 */
export function useAudioPreload(tracks: AudioTrack[]) {
  const preloadedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    tracks.forEach((track) => {
      if (!preloadedRef.current.has(track.id)) {
        const audio = new Audio();
        audio.preload = 'metadata';
        audio.src = track.src;
        preloadedRef.current.add(track.id);
      }
    });
  }, [tracks]);
}
