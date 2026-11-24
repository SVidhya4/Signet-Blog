import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: "initializing", // initializing | authenticated | unauthenticated
  userData: null,
  profileData: null,
  profileStatus: "idle", // idle | loading | ready | error
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.status = "authenticated";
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

    logout: (state) => {
      state.status = "unauthenticated";
      state.userData = null;
      state.profileData = null;
      state.profileStatus = "idle";
    },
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