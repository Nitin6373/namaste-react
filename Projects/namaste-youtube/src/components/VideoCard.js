import { Link } from "react-router-dom"


const VideoCard = ({ videoObj }) => {
    const { snippet, statistics } = videoObj
    const { channelTitle, title, thumbnails } = snippet
    const  viewCount  = statistics?.viewCount
    // console.log(snippet)
    // console.log(statistics)
    return (
        <Link to={"/watch?v=" + (typeof videoObj.id === "object" ? videoObj.id.videoId : videoObj.id)} className="shadow-2xl shrink-0 rounded-lg p-1 w-64 text-start border-gray-500 ">
            <img className="rounded-lg" src={thumbnails.medium.url} alt="Thumbnail" />
            <div className="*:mb-2">
                <h3 className="font-bold">{title}</h3>
                <ul className="text-sm *:mb-1">
                    <li>{channelTitle}</li>
                    <li>{viewCount} views</li>
                </ul>
            </div>
        </Link>
    )
}
export default VideoCard