
import { useSelector } from "react-redux"
import { GptSearch } from "../../components/GptSearch"
import { Header } from "../../components/Header"
import { MainContainer } from "../../components/MainContainer"
import { SecondaryContainer } from "../../components/SecondaryContainer"
import { useFetchMovies } from "../../hooks/useFetchMovie"

export const Browse = () => {
    const isGptPage = useSelector(store => store.gpt.showGptSearch)
    useFetchMovies()
    return (
        <div className="browse">
            <Header />
            <div className="blackback absolute w-screen -z-10 aspect-video bg-black/30">
            </div>
            {isGptPage ? <GptSearch />
                : <>
                    <MainContainer />
                    <SecondaryContainer />
                </>}

        </div>
    )
}