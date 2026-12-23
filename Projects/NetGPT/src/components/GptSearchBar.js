import { useSelector } from "react-redux"
import { lang } from "../utils/langConstant"


export const GptSearchBar = () => {
    const selected_lang = useSelector(store => store.lang.currentLang)
    console.log(selected_lang);
    return (
        <div className="pt-[10%] p-5  text-white">
            <form action="" className=" w-[50%] mx-auto bg-gray-500 grid grid-cols-10">
                <input type="text" name="" id="" className="bg-white text-black col-span-8 px-4 m-2 rounded-lg font-bold text-md" placeholder={lang[selected_lang].searchInputPlaceHolder} />
                <button className="p-2 px-4 bg-red-500 rounded-lg font-bold text-xl col-span-2 m-2">{lang[selected_lang].search}</button>
            </form>
        </div>
    )
}