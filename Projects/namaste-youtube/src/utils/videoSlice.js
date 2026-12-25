import { createSlice } from "@reduxjs/toolkit";

const videoSlice = createSlice({
    name: "video",
    initialState: {
        FetchedVideos: null
    },
    reducers: {
        addYoutubeVideos: (state, action) => {
            state.FetchedVideos = action.payload
        }
    }
})
export const { addYoutubeVideos } = videoSlice.actions
export default videoSlice.reducer