import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: false,
  userData: null,
  profileData: null,
  profileStatus: "idle", // idle | loading | ready | error
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.status = true;
      state.userData = action.payload.userData;
    },

    setProfileLoading: (state) => {
      state.profileStatus = "loading";
    },

    setProfile: (state, action) => {
      state.profileData = action.payload;
      state.profileStatus = "ready";
    },

    setProfileError: (state) => {
      state.profileData = null;
      state.profileStatus = "error";
    },

    logout: () => initialState,
  },
});

export const {
  login,
  setProfileLoading,
  setProfile,
  setProfileError,
  logout,
} = authSlice.actions;

export default authSlice.reducer;