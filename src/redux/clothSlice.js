import { createSlice } from "@reduxjs/toolkit";

const clothSlice = createSlice({
  name: "cloth",
  initialState: {
    allCloths: [],
    singleCloth : null,
  },
  reducers: {
    setAllCloths: (state, action) => {
      state.allCloths = action.payload;
    },
    setSingleCloth : (state,action) => {
      state.singleCloth = action.payload
    }
  },
});

export const { setAllCloths,setSingleCloth } = clothSlice.actions;
export default clothSlice.reducer;
