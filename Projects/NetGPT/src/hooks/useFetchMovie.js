import { useDispatch, useSelector } from "react-redux"
import { API_OPTIONS } from "../utils/constants"
import { addMovie } from "../utils/movieSlice"
import { useEffect } from "react"

export const useFetchMovies = () => {
    const dispatch = useDispatch()
    const nowPlaying = useSelector(store => store.movies.nowPlaying)
    const getNowPlayingMovies = async () => {
        // console.log("Work");
        try {
            const res = await fetch('https://api.themoviedb.org/3/movie/now_playing?page=1', API_OPTIONS)
            const json = await res.json()
            // console.log(json.results);
            // console.log("Data");
            dispatch(addMovie(json.results))
        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        if(!nowPlaying)
        getNowPlayingMovies()
    }, [])
}