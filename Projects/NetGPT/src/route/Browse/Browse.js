import { useSelector } from "react-redux"
import { Header } from "../../components/Header"

export const Browse = () => {
    const user = useSelector(store => store.user)
    // console.log(selector);
    return (
        <div className="browse">
            <Header />
            {
                user && <img src={user.photoURL} alt="pp of user" />
            }
        </div>
    )
}