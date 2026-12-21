
import { useSelector } from "react-redux"
import { VideoTitle } from "./VideoTitle";
import { VideoBackGround } from "./VideoBackGround";


export const MainContainer = () => {
    const movies = useSelector(state => state.movies?.nowPlaying)

    if (!movies) return;

    const mainMovie = movies[0]
    console.log(mainMovie);

    return (
        <div className="overflow-hidden">
            <VideoTitle title={mainMovie.original_title} overview={mainMovie.overview} />
            <VideoBackGround movieId={mainMovie.id} />
        </div>
    )
}