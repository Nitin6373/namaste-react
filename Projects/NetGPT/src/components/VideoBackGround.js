
import { useSelector } from "react-redux"
import { useFetchTrailer } from "../hooks/useFetchTrailer"


export const VideoBackGround = (props) => {
    const trailer = useSelector(store => store.movies?.trailerVideo)
    const { movieId } = props
    useFetchTrailer(movieId)
    if (!trailer) return
    return (
        <div className="">
            <iframe className="w-screen aspect-video" src={`https://www.youtube.com/embed/${trailer.key}?si=YZVP2HnE2G8pein0&autoplay=1&mute=1&controls=0`} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
    )
}