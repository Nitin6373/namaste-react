import { useSelector } from "react-redux"
import MovieList from "./MovieList"


export const GptSearchResult = () => {
    const { movieName, movieResult } = useSelector(store => store.gpt)
    if(!movieName) return null
    return (
        <div>
            {
                movieName.map((movie_name, index) => (
                    <MovieList key={movie_name} type={movie_name} movies={movieResult[index]} />
                ))
            }
        </div>
    )
}