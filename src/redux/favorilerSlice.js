import { createSlice } from "@reduxjs/toolkit";

const baslangicDurumu = {
  favoriler: [],
};

const favorilerSlice = createSlice({
  name: "favoriler",
  initialState: baslangicDurumu,
  reducers: {
    favoriEkle: (state, action) => {
      state.favoriler.push(action.payload);
    },
    favoriCikar: (state, action) => {
      state.favoriler = state.favoriler.filter(
        (id) => id !== action.payload
      );
    },
  },
});

export const { favoriEkle, favoriCikar } = favorilerSlice.actions;
export default favorilerSlice.reducer;
