import { Outlet } from "react-router-dom"
import MainCont from "./MainCont"
import SideBar from "./Sidebar"


const Body = ()=>{
    return (
        <div className="flex w-full">
            <SideBar/>
            <Outlet/>
        </div>
    )
}

export default Body