import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { closeMenu } from "../../utils/appSlice"
import { useSearchParams } from "react-router-dom"
import CommentCont from "../../components/CommentCont"
import { LiveChat } from "../../components/LiveChat"


export const WatchPage = () => {
    const dispatch = useDispatch()
    const [params] = useSearchParams()
    // console.log(params.get("v"));
    useEffect(() => {
        dispatch(closeMenu())
    }, [])
    return (
        <div className="flex-1">
            <div className=" flex gap-2 p-5">
                <iframe className="w-[70%] shrink h-[550px]" src={`https://www.youtube.com/embed/` + params.get("v")} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                <div className="w-[30%] h-[550px] shrink-0 rounded-xl border border-black">
                    <LiveChat />
                </div>
            </div>
            <CommentCont />
        </div>
    )
}