
import { useContext, useEffect, useState } from "react"
import { LOGO_URL } from "../utils/constants"
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import { UserContext } from "../utils/UserContext";
import { useSelector } from "react-redux";

const Header = () => {
    // let btnLogin = "Login"
    // Try To build a button which toggles it's text between login and logout

    const [btnState, setbtnState] = useState("Login")
    const onlineStatus = useOnlineStatus()
    const {loggedIn} = useContext(UserContext)

    // Subscribing To the Store
    const cartItem = useSelector((state)=>state.cart.Items)
    // console.log(cartItem);

    // console.log('Header Rendered');
    useEffect(() => {
        // console.log('UseEffect');
    }, [btnState])
    return <nav className="flex justify-around items-center border-2 border-solid p-5">

        <div className="logo">
            <img className="h-20 rounded-sm border" src={LOGO_URL} alt="" />
        </div>
        <div className="navlist">
            <ul className="flex items-center gap-5">
                <span className="text-2xl">{(onlineStatus) ? "🚀" : "🤡"}</span>
                <li className="list-none rounded-lg text-2xl p-3 border-2 border-solid">
                    <Link to={"/"}>
                        Home
                    </Link>
                </li>
                {/* <li className="list-none text-2xl p-3 border-2 border-solid">Cart</li> */}
                <li className="list-none rounded-lg text-2xl p-3 border-2 border-solid">
                    {/* Never Use Noraml Anchor Tag for Navigating between different pages in React */}
                    {/* Cause it always Reloads the Whole Page. */}
                    {/* <a href="/about">
                        About Us
                    </a> */}
                    <Link to={"/about"}>
                        About Us
                    </Link>
                </li>
                <li className="list-none rounded-lg text-2xl p-3 border-2 border-solid">
                    <Link to={"/contact"}>
                        Contact Us
                    </Link>
                </li>
                <button className="border rounded-lg cursor-pointer p-3 px-5 text-2xl border-solid" name={btnState} onClick={() => {
                    // btnLogin = btnLogin === "Login" ? "Logout" : "Login"
                    // console.log(btnLogin)

                    // now we have created a state variable so we only need to change this
                    // but we can't change a state like this
                    // this will trigger error of updating const var 
                    // won't trigger rerender aswell

                    // btnState = btnState === "Login" ? "Logout" : "Login"
                    setbtnState(btnState === "Login" ? "Logout" : "Login")

                }}>{btnState}</button>

                <li className="border p-3 rounded-sm">
                    User : {loggedIn}
                </li>
                <li className="border p-3 rounded-sm" >
                    Cart : {cartItem.length}
                </li>
            </ul>
        </div>
    </nav>
}

export default Header