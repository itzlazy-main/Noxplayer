import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentSongs: [],
  currentIndex: 0,
  isActive: false,
  isPlaying: false,
  activeSong: {},
  fullScreen: false,
  autoAdd: false,
  openedByClick: false,
};

const playerSlice = createSlice({
  name: "player",
  initialState,
  reducers: {
    setActiveSong: (state, action) => {
      const payload = action.payload || {};
      if (payload.song) state.activeSong = payload.song;
      if (Array.isArray(payload.data)) state.currentSongs = payload.data;
      if (payload.i !== undefined) {
        const index = Number(payload.i);
        if (Number.isInteger(index) && index >= 0 && index < state.currentSongs.length) {
          state.currentIndex = index;
          state.activeSong = state.currentSongs[index] || state.activeSong;
        }
      }
      state.isActive = Boolean(state.activeSong?.id || state.activeSong?.name);
      state.openedByClick = true;
    },

    nextSong: (state, action) => {
      const index = Number(action.payload);
      if (state.currentSongs.length && Number.isInteger(index) && index >= 0 && index < state.currentSongs.length) {
        state.activeSong = state.currentSongs[index];
        state.currentIndex = index;
        state.isActive = true;
        state.openedByClick = false;
      }
    },

    prevSong: (state, action) => {
      const index = Number(action.payload);
      if (state.currentSongs.length && Number.isInteger(index) && index >= 0 && index < state.currentSongs.length) {
        state.activeSong = state.currentSongs[index];
        state.currentIndex = index;
        state.isActive = true;
        state.openedByClick = false;
      }
    },

    playPause: (state, action) => {
      state.isPlaying = Boolean(action.payload);
    },

    setFullScreen: (state, action) => {
      state.fullScreen = Boolean(action.payload);
    },

    setAutoAdd: (state, action) => {
      state.autoAdd = Boolean(action.payload);
    },

    resetOpenedByClick: (state) => {
      state.openedByClick = false;
    },

    moveQueueSong: (state, action) => {
      const { from, to } = action.payload || {};
      if (
        !Number.isInteger(from) || !Number.isInteger(to) ||
        from < 0 || to < 0 ||
        from >= state.currentSongs.length || to >= state.currentSongs.length ||
        from === to
      ) return;

      const [song] = state.currentSongs.splice(from, 1);
      state.currentSongs.splice(to, 0, song);

      if (state.currentIndex === from) state.currentIndex = to;
      else if (from < state.currentIndex && to >= state.currentIndex) state.currentIndex -= 1;
      else if (from > state.currentIndex && to <= state.currentIndex) state.currentIndex += 1;

      state.activeSong = state.currentSongs[state.currentIndex] || state.activeSong;
    },

    removeQueueSong: (state, action) => {
      const index = action.payload;
      if (!Number.isInteger(index) || index < 0 || index >= state.currentSongs.length) return;

      const removingActiveSong = index === state.currentIndex;
      state.currentSongs.splice(index, 1);

      if (!state.currentSongs.length) {
        state.currentIndex = 0;
        state.activeSong = {};
        state.isActive = false;
        state.isPlaying = false;
        return;
      }

      if (index < state.currentIndex) state.currentIndex -= 1;
      if (removingActiveSong) {
        state.currentIndex = Math.min(index, state.currentSongs.length - 1);
        state.activeSong = state.currentSongs[state.currentIndex];
        state.isActive = true;
        state.openedByClick = false;
      }
    },
  },
});

export const {
  setActiveSong,
  nextSong,
  prevSong,
  playPause,
  setFullScreen,
  setAutoAdd,
  resetOpenedByClick,
  moveQueueSong,
  removeQueueSong,
} = playerSlice.actions;

export default playerSlice.reducer;
