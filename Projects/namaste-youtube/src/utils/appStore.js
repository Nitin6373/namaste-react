
import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./appSlice"
import videoReducer from "./videoSlice"
import suggestReducer from "./suggestionSlice"

const store = configureStore({
    reducer: {
        app: appReducer,
        video: videoReducer,
        suggest:suggestReducer
    }
})

export default store;