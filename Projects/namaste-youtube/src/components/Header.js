import { useDispatch } from "react-redux"
import { Hamburger_Url, search_btn_url, user_icon_url, Youtube_Logo_Url } from "../utils/constants"
import { toggleMenu } from "../utils/appSlice"


const Header = () => {
    const dispatch = useDispatch()
    const handleHamburgerClick = ()=>{
        dispatch(toggleMenu())
    }
    return (
        <div className="Header shadow-xl grid px-2 py-3  grid-flow-col">
            <div className="flex gap-4 p-1 col-span-1 ">
                <img onClick={handleHamburgerClick} className="h-10 cursor-pointer" src={Hamburger_Url} alt="hamburger"/>
                <a href="/">
                <img className="h-10" src={Youtube_Logo_Url} alt="hamburger" />
                </a>
            </div>
            <div className="col-span-10 flex p-1 justify-center">
                <input className="h-10 w-[40%] px-5 border rounded-l-xl border-r-0 border-gray-500" type="text" name="" placeholder="Enter here" id="" />
                <div>
                    <button className="border overflow-hidden border-gray-500  rounded-r-xl">
                        <img className="h-10" src={search_btn_url} alt="" />
                    </button>
                </div>
            </div>
            <div className="col-span-1 p-1 ">
                <img className="h-10" src={user_icon_url} alt="" />
            </div>
        </div>
    )
}

export default Header