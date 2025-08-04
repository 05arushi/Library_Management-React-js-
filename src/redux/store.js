
// store.js
import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage' 
import authReducer from './slice/authSlice'
import { combineReducers } from 'redux'

// 1. Combine reducers (if you have more slices later)
const rootReducer = combineReducers({
  auth: authReducer,
})

// 2. Persist config
const persistConfig = {
  key: 'library',
  storage,
  whitelist: ['auth'], // only persist the auth slice
}

// 3. Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer)

// 4. Configure store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // required for redux-persist
    }),
})

// 5. Create persistor
export const persistor = persistStore(store)
