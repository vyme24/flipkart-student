import {configureStore}  from "@reduxjs/toolkit";
import {authAPI} from "./services/authService";

export const store = configureStore({
    reducer : {
      [authAPI.reducerPath] : authAPI.reducer,
    },
    middleware : (getDefaultMiddleware) => getDefaultMiddleware().concat(authAPI.middleware)
})