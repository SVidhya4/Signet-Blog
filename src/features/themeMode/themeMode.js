import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    mode: localStorage.getItem("theme") || "system",
}

const themeModeSlice = createSlice({
    name: "themeMode",
    initialState,
    reducers : {
        setThemeMode: (state, action) => {
            state.mode = action.payload;
            localStorage.setItem("theme", action.payload);
        }
    }
});

export const { setThemeMode } = themeModeSlice.actions;
export default themeModeSlice.reducer;