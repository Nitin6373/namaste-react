
import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./appSlice"
import videoReducer from "./videoSlice"
import suggestReducer from "./suggestionSlice"
import chatReducer from "./chatSlice"

const store = configureStore({
    reducer: {
        app: appReducer,
        video: videoReducer,
        suggest: suggestReducer,
        liveChat: chatReducer
    }
})

export default store;