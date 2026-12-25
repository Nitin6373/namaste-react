import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { closeMenu } from "../../utils/appSlice"
import { useSearchParams } from "react-router-dom"
import CommentCont from "../../components/CommentCont"


export const WatchPage = () => {
    const dispatch = useDispatch()
    const [params] = useSearchParams()
    // console.log(params.get("v"));
    useEffect(() => {
        dispatch(closeMenu())
    }, [])
    return (
        <div className="">
            <div className="flex-1 p-5">
                <iframe width="1100" height="550" src={`https://www.youtube.com/embed/` + params.get("v")} title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
            <CommentCont/>
        </div>
    )
}