import { configureStore } from '@reduxjs/toolkit'
import studentEditReducer from './studentEditSlice'

export const store = configureStore({
  reducer:{
    fake: ()=> "hello redux",
    studentEdit: studentEditReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch