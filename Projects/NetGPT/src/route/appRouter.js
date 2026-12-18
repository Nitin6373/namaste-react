import { createBrowserRouter } from "react-router-dom";
import { App } from "../App";
import { Login } from "./Login/Login";
import { Browse } from "./Browse/Browse";


export const appRouter = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <Login />
            },
            {
                path: "/browse",
                element: <Browse />
            }
        ]
    }
])