import { useEffect, useState } from "react"
import { ChatMsg } from "./ChatMsg"
import { useDispatch, useSelector } from "react-redux"
import { addMessages } from "../utils/chatSlice"
import { generateName, makeid } from "../utils/helper"


export const LiveChat = () => {
    const dispatch = useDispatch()
    const { messages } = useSelector(store => store.liveChat)
    const [liveMsg, setliveMsg] = useState("")

    const handleSubmit = (e)=>{
        e.preventDefault()
        // console.log(liveMsg);
        dispatch(addMessages({name:"Me",text:liveMsg}))
    }

    useEffect(() => {
        const i = setInterval(() => {
            // console.log('Api Polling')
            dispatch(addMessages({ name: generateName(), text: makeid(20) }))
        }, 500)

        return () => clearInterval(i)
    }, [])

    if (!messages) return null

    return (
        <>
            <div className="h-full overflow-y-auto flex flex-col-reverse p-3">
                {/* {console.log(messages.length)} */}
                {messages.map((msg, index) => (
                    <ChatMsg
                        key={index}
                        name={msg.name}
                        text={msg.text}
                    />
                ))}
            </div>
            <form onSubmit={(e)=>handleSubmit(e)} className="p-3 flex gap-3 border border-black">
                <input value={liveMsg} onChange={(e)=>setliveMsg(e.target.value)} className="p-4 border w-64" type="text" placeholder="Enter Here" />
                <button className="p-4 rounded-xl bg-red-500 text-white ">Submit</button>
            </form>
        </>
    )
}