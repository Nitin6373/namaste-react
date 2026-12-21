import { IMG_URL } from "../utils/constants";

export const MovieCard = ({ IndividualMovie }) => {
    console.log(IndividualMovie);
    return (
        <div className="shrink-0 w-48 rounded-lg border overflow-hidden">
            <img src={IMG_URL + IndividualMovie.poster_path
            } alt="Movie Poster" />
        </div>
    )
}