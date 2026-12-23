import { createSlice } from "@reduxjs/toolkit";


const langSlice = createSlice({
    name: "language",
    initialState: {
        currentLang: "en"
    },
    reducers: {
        changeLang: (state, action) => {
            state.currentLang = action.payload
        }
    }
})

export default langSlice.reducer
export const { changeLang } = langSlice.actions