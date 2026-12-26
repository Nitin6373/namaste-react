import { useDispatch, useSelector } from "react-redux"
import { Hamburger_Url, search_btn_url, user_icon_url, Youtube_Logo_Url, YOUTUBE_SEARCH_API, YOUTUBE_SUGGESTION_API } from "../utils/constants"
import { toggleMenu } from "../utils/appSlice"
import { useEffect, useState } from "react"
import { cacheResult } from "../utils/suggestionSlice"
import { addYoutubeVideos } from "../utils/videoSlice"


const Header = () => {
    const dispatch = useDispatch()
    const [searchBox, setSearchBox] = useState("")
    const [suggestion, setSuggestion] = useState([])
    const [showSuggestion, setShowSuggestion] = useState(false)
    const suggestCache = useSelector(store => store.suggest)
    const handleHamburgerClick = () => {
        dispatch(toggleMenu())
    }
    const handleSuggestionClick = async (suggestionQuery)=>{
        // console.log(suggestionQuery);
        setSearchBox(suggestionQuery)
        setShowSuggestion(false)
        const res = await fetch(YOUTUBE_SEARCH_API + "?part=snippet&type=video&q=" + suggestionQuery + "&maxResults=50&key=" + process.env.REACT_APP_YOUTUBE_API_KEY)
        const data = await res.json();
        // console.log(data);
        dispatch(addYoutubeVideos(data))
    }
    const getSuggestion = async () => {
        if (searchBox) {
            // console.log(searchBox);
            const res = await fetch(YOUTUBE_SUGGESTION_API + searchBox)
            const data = await res.json()
            // console.log(data[1]);
            setSuggestion(data[1])
            dispatch(cacheResult({ [searchBox]: data[1] }))
        }
    }
    useEffect(() => {
        // Make an api call after every key press 
        // but if the difference of time between two key stroke is less then 200ms then decline it.
        const timer = setTimeout(() => {
            if (suggestCache[searchBox]) {
                // console.log('used cache');
                setSuggestion(suggestCache[searchBox])
            } else {
                getSuggestion()
            }
        }, 200);
        return () => {
            clearTimeout(timer)
        }
    }, [searchBox])
    return (
        <div className="Header shadow-xl grid px-2 py-3  grid-flow-col">
            <div className="flex gap-4 p-1 col-span-1 ">
                <img onClick={handleHamburgerClick} className="h-10 cursor-pointer" src={Hamburger_Url} alt="hamburger" />
                <a href="/">
                    <img className="h-10" src={Youtube_Logo_Url} alt="hamburger" />
                </a>
            </div>
            <div className="col-span-10 ">
                <div className="flex p-1 justify-center relative">
                    <input className="h-10 w-[40%] px-5 border rounded-l-xl border-r-0 border-gray-500" value={searchBox} onChange={(e) => setSearchBox(e.target.value)} type="text" name="" placeholder="Enter here" id="" onBlur={() => setShowSuggestion(false)} onFocus={() => setShowSuggestion(true)} />
                    <div>
                        <button className="border overflow-hidden border-gray-500  rounded-r-xl">
                            <img className="h-10" src={search_btn_url} alt="" />
                        </button>
                    </div>
                    {
                        showSuggestion &&
                        <div className="suggestion absolute top-12 w-full  ">
                            <ul className="">
                                {
                                    suggestion.map(item => (
                                        <li key={item} onMouseDown={() => handleSuggestionClick(item)} className="bg-white hover:bg-gray-300 border-gray-500 border py-3 w-[44%] rounded-lg mb-1 cursor-pointer mx-auto shadow-lg px-5">🔍 {item}</li>
                                    ))
                                }
                            </ul>
                        </div>
                    }
                </div>
            </div>
            <div className="col-span-1 p-1 ">
                <img className="h-10" src={user_icon_url} alt="" />
            </div>
        </div>
    )
}

export default Header