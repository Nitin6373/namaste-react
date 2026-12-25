import { useSelector } from "react-redux"
import { Link } from "react-router-dom";

const SideBar = () => {
    const isMenuOpen = useSelector(store=>store.app.isMenuOpen)
    // console.log(isMenuOpen);
    if(!isMenuOpen) return null;
    return (
        <div className="p-5 shadow-xl w-[10%] bg-purple-5000">
            <ul>
                <li><Link to={"/"}>Home</Link></li>
                <li>Shorts</li>
                <li>Video</li>
                <li>Live</li>
            </ul>
            <h1 className="font-bold mt-3">Subscription</h1>
            <ul>
                <li>Music</li>
                <li>Sports</li>
                <li>Gaming</li>
                <li>Movies</li>
            </ul>
            <h1 className="font-bold mt-3">Watch Later</h1>
            <ul>
                <li>Music</li>
                <li>Sports</li>
                <li>Gaming</li>
                <li>Movies</li>
            </ul>
        </div>
    )
}
export default SideBar