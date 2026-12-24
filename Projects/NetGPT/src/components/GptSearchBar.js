import { useDispatch, useSelector } from "react-redux"
import { lang } from "../utils/langConstant"
import { useRef } from "react"
import { API_OPTIONS } from "../utils/constants"
import { addGptMovie } from "../utils/gptSlice"
import { client } from "../utils/openAi";


export const GptSearchBar = () => {
    const selected_lang = useSelector(store => store.lang.currentLang)
    const dispatch = useDispatch()
    // console.log(selected_lang);
    const searchInputBox = useRef(null)
    const searchMovieTMDB = async (movie) => {
        const res = await fetch('https://api.themoviedb.org/3/search/movie?query=' + movie + '&include_adult=false&language=en-US&page=1', API_OPTIONS)
        const data = await res.json()
        return data.results
    }
    const handleformSubmit = async (e) => {
        try {

            e.preventDefault()
            const searchText = searchInputBox.current.value
            const GptQuery = `Act as an expert in recommending movies.
            Recommend only the top 5 highest-rated movies for this query: ${searchText}.
            
            Return ONLY the movie names, comma-separated.
            Do not include explanations, ratings, numbering, or any additional text.
            
            Example output:
            Golmaal,Tees Maar Khan,Hera Pheri,Dune,Doomsday`;

            const response = await client.responses.create({
                model: "gpt-6.2-sol",
                instructions: "You are an expert movie recommendation assistant.",
                input: GptQuery,
            });

            if (!response.output_text) {
                alert("search Failed Try again")
                return
            }

            const gpt_Movies = response?.output_text.split(",")
            // console.log(response.output_text);

            // now for every movie in this gpt_movies i have to fetch the movies from the tmdb
            const promiseArr = gpt_Movies.map(movie => searchMovieTMDB(movie))
            // [promise,promise,promise,promise,promise] cause the helper func is async function
            const ResultArr = await Promise.all(promiseArr)
            // console.log(ResultArr)
            dispatch(addGptMovie({ movieName: gpt_Movies, movieResult: ResultArr }))
        } catch (err) {
            console.log(err);
        }
    }
    return (
        <div className="pt-[10%] p-5  text-white">
            <form action="" className=" w-[50%] mx-auto bg-gray-500 grid grid-cols-10" onSubmit={handleformSubmit}>
                <input type="text" name="" ref={searchInputBox} id="" className="bg-white text-black col-span-8 px-4 m-2 rounded-lg font-bold text-md" placeholder={lang[selected_lang].searchInputPlaceHolder} />
                <button className="p-2 px-4 bg-red-500 rounded-lg font-bold text-xl col-span-2 m-2">{lang[selected_lang].search}</button>
            </form>
        </div>
    )
}