import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { LOGO_URL } from "../utils/constants";


export const Header = () => {
    const user = useSelector(store => store.user)
    const handleSignOut = () => {
        signOut(auth).then(() => {
            // Sign-out successful.
            // navigate("/")
        }).catch((error) => {
            // An error happened.
            alert("Something Went Wrong")
        });
    }
    return (
        <div className="absolute w-screen flex justify-between z-10 header bg-linear-to-b from-black py-5 pb-2 px-48">
            <img className="w-40" src={LOGO_URL} alt="" />
            {user &&
                <div className="flex p-2 gap-2">
                    <img className="w-10 rounded-xl" src={user.photoURL} />
                    <button onClick={handleSignOut} className="bg-red-500 py-2 px-5 font-bold text-white cursor-pointer rounded-xl">Sign Out</button>
                </div>
            }
        </div>
    )
}