import { useEffect } from "react";
import { YOUTUBE_VIDEO_API } from "../utils/constants.js";
import { useDispatch, useSelector } from "react-redux";
import { addYoutubeVideos } from "../utils/videoSlice.js";
import VideoCard from "./VideoCard.js";

const VideoCont = () => {
    const dispatch = useDispatch()
    const videosList = useSelector(store => store.video.FetchedVideos)
    const getVideo = async () => {
        const res = await fetch(YOUTUBE_VIDEO_API)
        const data = await res.json()
        // console.log(data);
        dispatch(addYoutubeVideos(data))
    }
    useEffect(() => {
        getVideo()
    }, [])
    // Early Returning
    if (!videosList) return null
    return (
        <div className="flex gap-4 h-[calc(100vh-152px)] overflow-y-auto justify-start flex-wrap">
            {
                videosList.items.map((video)=>(
                    <VideoCard key={video.id} videoObj={video} />
                ))
            }
        </div>
    )
}

export default VideoCont