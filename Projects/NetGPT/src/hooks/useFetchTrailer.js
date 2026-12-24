import { useDispatch, useSelector } from "react-redux"
import { API_OPTIONS } from "../utils/constants"
import { addTrailer } from "../utils/movieSlice"
import { useEffect } from "react"

export const useFetchTrailer = (movieId) => {
    // console.log(movieId);
    const dispatch = useDispatch()
    const trailer = useSelector(store => store.movies.trailerVideo)
    const getTrailer = async () => {
        const res = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos`, API_OPTIONS)
        const json = await res.json()
        // console.log(json);
        const filter = json.results.filter(obj => obj.type == "trailer")
        const Finaltrailer = filter.length ? filter[0] : json.results[0]
        dispatch(addTrailer(Finaltrailer))
    }
    useEffect(() => {
        if (!trailer)
            getTrailer()
    }, [])
}