import { useContext } from "react"
import { Link } from "react-router-dom"
import { UserContext } from "../utils/UserContext";

export const ResCard = ({ resData }) => {
    const {loggedIn} = useContext(UserContext)
    return <Link data-testid={"resCard"} to={"/res/" + resData.id} aria-label={resData.brand} className="res-card p-5 w-62.5 h-80 border flex-col  gap-2 flex">
        <h2>{resData.brand || "Something New"}</h2>
        <div className="image">
            <img className="w-35" src={resData.images[0]} alt="" />
        </div>
        <h2>{resData.rating} Stars</h2>
        <h2>Rupees : {resData.price}</h2>
        <span>{resData.title}</span>
        <span>{loggedIn}</span>
    </Link>
}

export const InStockCard = (ResCard) => {
    return ({resData}) => {
        // console.log(resData);
        return (
            <div className="relative">
                <label htmlFor="" className="absolute top-0 right-0 rounded-sm bg-black text-white text-sm py-1 px-2">Recommended</label>
                <ResCard resData={resData} />
            </div>
        )
    }
}