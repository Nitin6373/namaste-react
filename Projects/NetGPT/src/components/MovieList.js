import { MovieCard } from "./MovieCard"

const MovieList = ({ type, movies }) => {
    return (
        <div className="py-2 px-5 ">
            <div className="title pb-2">
                <h1 className="font-bold text-2xl">{type}</h1>
            </div>
            <div className="movies flex overflow-x-auto gap-5">
                {
                    movies && movies.map(item =>
                        <MovieCard key={item.id} IndividualMovie={item} />
                    )
                }
            </div>
        </div>
    )
}

export default MovieList
