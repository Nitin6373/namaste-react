import { createSlice } from "@reduxjs/toolkit";

const suggestionSlice = createSlice({
    name: "suggestion",
    initialState: {},
    reducers: {
        cacheResult: (state, action) => {
            return { ...action.payload, ...state }
        }
    }
})
export default suggestionSlice.reducer
export const { cacheResult } = suggestionSlice.actions