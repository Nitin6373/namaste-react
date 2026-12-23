import { useRef, useState } from "react"
import { Header } from "../../components/Header"
import { Validate } from "../../utils/validate"
import { auth } from "../../utils/firebase"
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth"
import { useDispatch } from "react-redux"
import { addUser } from "../../utils/userSlice"
import { USER_AVATAR } from "../../utils/constants"

export const Login = () => {
    const [isSignIn, setIsSignIn] = useState(true)
    const [errMsg, setErrMsg] = useState("")
    const dispatch = useDispatch()
    const ToggleSignIn = () => {
        setIsSignIn(!isSignIn)
    }
    const name = useRef(null)
    const email = useRef(null)
    const password = useRef(null)

    const handleSubmit = (e) => {
        e.preventDefault()
        const err = isSignIn ? Validate(email.current.value, password.current.value) : Validate(email.current.value, password.current.value, name.current.value)
        setErrMsg(err)
        if (err) return;

        // console.log('Valid');

        if (isSignIn) {
            // Authentication can be connected here later.
            signInWithEmailAndPassword(auth, email.current.value, password.current.value)
                .then((userCredential) => {
                    // Signed in 
                    const user = userCredential.user;
                    // console.log(user);
                    // ...
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    setErrMsg(errorMessage)
                });
            // console.log("Sign-in form validated", email.current.value);
        } else {
            // Account creation can be connected here later.
            createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
                .then((userCredential) => {
                    // Signed up 
                    const user = userCredential.user;
                    updateProfile(auth.currentUser, {
                        displayName: name.current.value, photoURL: USER_AVATAR
                    }).then(() => {
                        // Profile updated!
                        const { uid, email, displayName, photoURL } = auth.currentUser
                        dispatch(addUser({ uid, email, displayName, photoURL }))
                    }).catch((error) => {
                        setErrMsg(error)
                    });
                })
                .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    // ..
                    setErrMsg(errorMessage)
                });
        }
    }
    return (
        <div className="relative login bg-[url('../public/bg.jpg')] w-screen h-screen">
            <Header />
            <div className="absolute bg-black h-screen w-screen opacity-30"></div>
            <div className="flex justify-center h-screen w-screen  items-center">
                <form onSubmit={(e) => handleSubmit(e)} className="bg-black p-7 w-100 rounded-xl  opacity-90 gap-5 flex flex-col text-white" action="">
                    <h1 className="font-bold text-3xl ">{isSignIn ? "Sign In" : "Sign Up"}</h1>
                    {!isSignIn && <input ref={name} type="text" className="bg-gray-700 py-4 px-8 rounded-md" name="username" id="" placeholder="UserName" />}
                    <input ref={email} type="text" className="bg-gray-700 py-4 px-8 rounded-md" name="email" id="" placeholder="Email Address" />
                    <input ref={password} type="password" className="bg-gray-700 py-4 px-8 rounded-md" name="password" id="" placeholder="Password" />
                    <p className="text-red-500 font-bold text-lg">{errMsg}</p>
                    <input value={isSignIn ? "Sign In" : "Sign Up"} type="submit" className="bg-red-600 cursor-pointer py-2 font-bold text-lg rounded-md" />
                    <div onClick={ToggleSignIn} className="cursor-pointer">
                        <p className="text-center">{isSignIn ? "New To Netflix ??" : "Already Have an Account ??"}</p>
                        <p className="text-center underline font-bold">{isSignIn ? "Sign Up Now" : "Sign In Now"}</p>
                    </div>
                </form>
            </div>
        </div>
    )
}