
import ReactDOM from "react-dom/client"
import Header from "./components/Header.js"
import Body from "./components/Body.js";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import { About } from "./components/AboutPage.js";
import { Error } from "./components/Error.js";
import { Contact } from "./components/Contact.js";
import { ResMenu } from "./components/RestMenu.js";

const root = ReactDOM.createRoot(document.querySelector(".root"))

const AppCmp = () => {
    return (
        <div>
            <Header />
            {/* <Body /> */}
            <Outlet />
        </div>
    )
}

const router = createBrowserRouter([
    {
        path: "/",
        element: <AppCmp />,
        errorElement: <Error />,
        children: [
            {
                path: "/",
                element: <Body />
            },
            {
                path: "/about",
                element: <About />
            },
            {
                path: "/contact",
                element: <Contact />
            },
            {
                path: "/res/:id",
                element: <ResMenu />
            },
        ]
    },

])
root.render(<RouterProvider router={router} />)