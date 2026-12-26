
import { useSelector } from "react-redux";
import VideoCard from "./VideoCard.js";
import { useFetchYoutubeVideos } from "../hooks/useFetchYoutubeVideos.js";

const VideoCont = () => {
    useFetchYoutubeVideos()
    const videosList = useSelector(store => store.video.FetchedVideos)
    // Early Returning
    if (!videosList) return null
    return (
        <div className="flex gap-4 h-[calc(100vh-152px)] overflow-y-auto justify-start flex-wrap">
            {
                videosList.items.map((video) => (
                    <VideoCard key={(typeof video.id === "object" ? video.id.videoId : video.id)} videoObj={video} />
                ))
            }
        </div>
    )
}

export default VideoCont