// src/redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import matchesReducer from "./slices/matchesSlice";
// import uiReducer from "./slices/uiSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      matches: matchesReducer,
      //   ui: uiReducer,
    },
    devTools: process.env.NODE_ENV !== "production",
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
