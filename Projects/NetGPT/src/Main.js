import React from "react"
import ReactDOM from "react-dom/client"
import { RouterProvider } from "react-router-dom"
import { appRouter } from "./route/appRouter"
import { Provider } from "react-redux"
import { appStore } from "./utils/appStore"

const root = ReactDOM.createRoot(document.querySelector(".root"))
root.render(
    <React.StrictMode>
        <Provider store={appStore}>
            <RouterProvider router={appRouter} />
        </Provider>
    </React.StrictMode>
)