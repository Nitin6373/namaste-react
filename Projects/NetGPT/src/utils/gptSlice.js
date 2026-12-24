import { createSlice } from "@reduxjs/toolkit";

const gptSlice = createSlice({
    name: "Gpt",
    initialState: {
        showGptSearch: false,
        movieResult: null,
        movieName: null
    },
    reducers: {
        toggleState: (state, action) => {
            state.showGptSearch = !state.showGptSearch
        },
        addGptMovie: (state, action) => {
            const { movieResult, movieName } = action.payload
            state.movieResult = movieResult
            state.movieName = movieName
        }
    }
})

export const { toggleState, addGptMovie } = gptSlice.actions
export default gptSlice.reducer;