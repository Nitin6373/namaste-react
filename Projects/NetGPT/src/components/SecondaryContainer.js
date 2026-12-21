import { useSelector } from "react-redux"
import MovieList from "./MovieList"


export const SecondaryContainer = ()=>{
    const movies = useSelector(store => store.movies.nowPlaying)
    return (
        <div className="bg-black text-white ">
            <div className="relative px-10 -mt-70">
            <MovieList type={"NowPlaying"} movies={movies}/>
            <MovieList type={"Upcoming"} movies={movies}/>
            <MovieList type={"Old"} movies={movies}/>
            </div>
        </div>
    )
}