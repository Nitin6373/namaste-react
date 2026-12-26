import { useEffect } from "react"
import { addYoutubeVideos } from "../utils/videoSlice"
import { useDispatch } from "react-redux"
import { YOUTUBE_VIDEO_API } from "../utils/constants"

export const useFetchYoutubeVideos = () => {
    const dispatch = useDispatch()
    const getVideo = async () => {
        const res = await fetch(YOUTUBE_VIDEO_API)
        const data = await res.json()
        // console.log(data);
        dispatch(addYoutubeVideos(data))
    }
    useEffect(() => {
        getVideo()
    }, [])
}
