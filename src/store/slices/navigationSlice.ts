import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type TransitionDirection = 'forward' | 'back' | 'none';

interface NavigationState {
  previousPath: string | null;
  currentPath: string;
  transitionDirection: TransitionDirection;
  isNavigating: boolean;
}

const initialState: NavigationState = {
  previousPath: null,
  currentPath: '/',
  transitionDirection: 'none',
  isNavigating: false,
};

const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: {
    setCurrentPath: (state, action: PayloadAction<string>) => {
      state.previousPath = state.currentPath;
      state.currentPath = action.payload;
    },
    setTransitionDirection: (state, action: PayloadAction<TransitionDirection>) => {
      state.transitionDirection = action.payload;
    },
    setNavigating: (state, action: PayloadAction<boolean>) => {
      state.isNavigating = action.payload;
    },
    navigate: (
      state,
      action: PayloadAction<{ path: string; direction?: TransitionDirection }>
    ) => {
      state.previousPath = state.currentPath;
      state.currentPath = action.payload.path;
      state.transitionDirection = action.payload.direction ?? 'forward';
      state.isNavigating = true;
    },
    navigationComplete: (state) => {
      state.isNavigating = false;
      state.transitionDirection = 'none';
    },
  },
});

export const {
  setCurrentPath,
  setTransitionDirection,
  setNavigating,
  navigate,
  navigationComplete,
} = navigationSlice.actions;

export default navigationSlice.reducer;
