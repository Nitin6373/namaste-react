
import ReactDOM from "react-dom/client"
import Header from "./components/Header.js"
import Body from "./components/Body.js";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
// import About from "./components/AboutPage.js";
import { Error } from "./components/Error.js";
import { Contact } from "./components/Contact.js";
import { ResMenu } from "./components/RestMenu.js";
import { lazy, useContext, useState } from "react";
import { UserContext } from "./utils/UserContext.js";

const root = ReactDOM.createRoot(document.querySelector(".root"))

const AppCmp = () => {
    const { loggedIn } = useContext(UserContext)
    const [loggedInUser, setContext] = useState("Nitin")
    return (
        <div className="px-5">
            user : {loggedIn}
            <UserContext.Provider value={{ loggedIn: loggedInUser, setContext }}>
                <Header />
                {/* <UserContext.Provider value={{ loggedIn: "Josh" }}> */}
                <Outlet />
                {/* </UserContext.Provider> */}
            </UserContext.Provider>
            {/* <Body /> */}
        </div>
    )
}

const About = lazy(() => import("./components/AboutPage.js"))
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