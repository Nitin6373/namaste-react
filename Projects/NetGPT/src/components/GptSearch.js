import { GptSearchBar } from "./GptSearchBar";
import { GptSearchResult } from "./GptSearchResult";
export const GptSearch = () => {
    return (
        <div className="bg-[url('../public/bg.jpg')] h-screen w-screen">
            <GptSearchBar />
            <GptSearchResult />
        </div>
    )
}