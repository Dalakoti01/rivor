import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";
import { thunk } from "redux-thunk"; // latest version uses named export
import clothSlice from "./clothSlice";
import cartSlice from "./cartSlice"

const persistConfig = {
  key: "root",
  storage,
};

const rootReducer = combineReducers({
  cloth: clothSlice,
  cart : cartSlice
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});


export const persistor = persistStore(store);
