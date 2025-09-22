import { createStore } from "@reduxjs/toolkit";
import reducer from "../reducers/index.reducer";

const store = createStore(reducer);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
