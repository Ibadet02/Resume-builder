import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./rootReducer";
import { ThunkDispatch } from 'redux-thunk';
import { AnyAction } from 'redux';

const store = configureStore({
  reducer: rootReducer,
});

export type AppStore = typeof store;
// export type AppDispatch = typeof store.dispatch;
export type AppDispatch = ThunkDispatch<RootState, void, AnyAction>;
export type RootState = ReturnType<typeof store.getState>;

export default store;



