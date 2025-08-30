import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

interface EditState {
  editingStudentId: number | null
}

const initialState: EditState = {
  editingStudentId: null,
}

const studentEditSlice = createSlice({
  name: 'studentEdit',
  initialState,
  reducers: {
    setEditingStudentId(state, action: PayloadAction<number | null>) {
      state.editingStudentId = action.payload
    },
    clearEditingStudent(state) {
      state.editingStudentId = null
    },
  },
})

export const { setEditingStudentId, clearEditingStudent } = studentEditSlice.actions
export default studentEditSlice.reducer

