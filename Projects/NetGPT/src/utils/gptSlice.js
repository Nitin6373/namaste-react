import { createSlice } from "@reduxjs/toolkit";

const gptSlice = createSlice({
    name: "Gpt",
    initialState: {
        showGptSearch: false
    },
    reducers: {
        toggleState: (state, action) => {
            state.showGptSearch = !state.showGptSearch
        }
    }
})

export const { toggleState } = gptSlice.actions
export default gptSlice.reducer;