import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";


export const Header = () => {
    const navigate = useNavigate()
    const handleSignOut = () => {
        signOut(auth).then(() => {
            // Sign-out successful.
            navigate("/")
        }).catch((error) => {
            // An error happened.
            alert("Something Went Wrong")
        });
    }
    return (
        <div className="absolute w-screen flex justify-between z-10 header bg-linear-to-b from-black py-5 px-48">
            <img className="w-40" src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAS6l27Vlg_wxQ-yA9fRU5ACyEbvDusVWAvGSsm1FIsZ-I7pe9LWOTyLiZsiZnErgGXdsu47uK6pD6hEUP-KSSnGkP3XCE3mwQ21wKhpQXOyTYkX44jQUUpRDmdM8GLl8KfffPfJUTXk.svg" alt="" />
            <button onClick={handleSignOut} className="bg-red-500 py-2 px-5 font-bold text-white cursor-pointer rounded-xl">Sign Out</button>
        </div>
    )
}