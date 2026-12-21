
import { Header } from "../../components/Header"
import { MainContainer } from "../../components/MainContainer"
import { SecondaryContainer } from "../../components/SecondaryContainer"
import { useFetchMovies } from "../../hooks/useFetchMovie"

export const Browse = () => {
    useFetchMovies()
    return (
        <div className="browse">
            <Header />
            <div className="blackback absolute w-screen aspect-video bg-black/30">
            </div>
            <MainContainer />
            <SecondaryContainer />
        </div>
    )
}