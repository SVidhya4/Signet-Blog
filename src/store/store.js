import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import themeModeReducer from '../features/themeMode/themeMode';

const store = configureStore({
    reducer : {
        auth : authReducer,
        themeMode : themeModeReducer,
    }
})

export default store;