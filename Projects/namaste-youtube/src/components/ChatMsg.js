import { user_icon_url } from "../utils/constants"

export const ChatMsg = ({ name, text }) => {
    return (
        <div className="flex gap-4 items-center mb-2 bg-slate-300 px-3 py-2 rounded-md">
            <img className="w-8 rounded-lg" src={user_icon_url} alt="" />
            <span>{name}</span>
            <span className="w-[70%] break-words">{text}</span>
        </div>
    )
}