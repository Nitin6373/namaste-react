import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LOGO_URL, SUPPORTED_LANG } from "../utils/constants";
import { toggleState } from "../utils/gptSlice";
import { lang } from "../utils/langConstant";
import { changeLang } from "../utils/langSlice";


export const Header = () => {
    const dispatch = useDispatch()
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
    const handleGPTSearchClick = () => {
        // Toggle The Browse Page content 
        // between movies list
        // or gpt search
        dispatch(toggleState())
    }
    const handleLangChange = (e)=>{
        // console.log(e.target.value);
        dispatch(changeLang(e.target.value))
    }
    return (
        <div className="absolute w-screen flex justify-between z-10 header bg-linear-to-b from-black py-5 pb-2 px-48">
            <img className="w-40" src={LOGO_URL} alt="" />
            {user &&
                <div className="flex gap-5">
                    <select name="" className="bg-white px-4 rounded-lg" id="" onChange={handleLangChange}>
                        {
                            SUPPORTED_LANG.map(lang => (
                                <option key={lang.identifier} value={lang.identifier}>{lang.name}</option>
                            ))
                        }
                    </select>
                    <div className="flex p-2 gap-2">
                        <img className="w-10 rounded-xl" src={user.photoURL} />
                        <button onClick={handleSignOut} className="bg-red-500 py-2 px-5 font-bold text-white cursor-pointer rounded-xl">Sign Out</button>
                    </div>
                    <button onClick={handleGPTSearchClick} className="text-white cursor-pointer bg-purple-500 px-2 rounded-xl">GptSearch</button>
                </div>
            }
        </div>
    )
}