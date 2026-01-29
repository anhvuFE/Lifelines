import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AudioTrack } from '@/types';

interface AudioState {
  isPlaying: boolean;
  currentTrack: AudioTrack | null;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  playlist: AudioTrack[];
  playlistIndex: number;
}

const initialState: AudioState = {
  isPlaying: false,
  currentTrack: null,
  currentTime: 0,
  duration: 0,
  volume: 0.8,
  isMuted: false,
  playlist: [],
  playlistIndex: 0,
};

const audioSlice = createSlice({
  name: 'audio',
  initialState,
  reducers: {
    play: (state) => {
      state.isPlaying = true;
    },
    pause: (state) => {
      state.isPlaying = false;
    },
    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    setCurrentTrack: (state, action: PayloadAction<AudioTrack>) => {
      state.currentTrack = action.payload;
      state.currentTime = 0;
    },
    setCurrentTime: (state, action: PayloadAction<number>) => {
      state.currentTime = action.payload;
    },
    setDuration: (state, action: PayloadAction<number>) => {
      state.duration = action.payload;
    },
    setVolume: (state, action: PayloadAction<number>) => {
      state.volume = Math.max(0, Math.min(1, action.payload));
      if (state.volume > 0) {
        state.isMuted = false;
      }
    },
    toggleMute: (state) => {
      state.isMuted = !state.isMuted;
    },
    setMuted: (state, action: PayloadAction<boolean>) => {
      state.isMuted = action.payload;
    },
    setPlaylist: (state, action: PayloadAction<AudioTrack[]>) => {
      state.playlist = action.payload;
      state.playlistIndex = 0;
    },
    nextTrack: (state) => {
      if (state.playlistIndex < state.playlist.length - 1) {
        state.playlistIndex += 1;
        state.currentTrack = state.playlist[state.playlistIndex];
        state.currentTime = 0;
      }
    },
    previousTrack: (state) => {
      if (state.playlistIndex > 0) {
        state.playlistIndex -= 1;
        state.currentTrack = state.playlist[state.playlistIndex];
        state.currentTime = 0;
      }
    },
    setPlaylistIndex: (state, action: PayloadAction<number>) => {
      if (action.payload >= 0 && action.payload < state.playlist.length) {
        state.playlistIndex = action.payload;
        state.currentTrack = state.playlist[action.payload];
        state.currentTime = 0;
      }
    },
    resetAudio: (state) => {
      state.isPlaying = false;
      state.currentTime = 0;
    },
  },
});

export const {
  play,
  pause,
  togglePlay,
  setCurrentTrack,
  setCurrentTime,
  setDuration,
  setVolume,
  toggleMute,
  setMuted,
  setPlaylist,
  nextTrack,
  previousTrack,
  setPlaylistIndex,
  resetAudio,
} = audioSlice.actions;

export default audioSlice.reducer;
