

export const VideoTitle = (props)=>{
    const {title ,overview} = props
    return(
        <div className="absolute w-screen aspect-video pl-20 pt-[10%] text-white p-8">
            <h1 className="font-bold text-5xl">{title}</h1>
            <p className="py-7 w-1/4 font-serif">{overview}</p>
            <div className="btns flex gap-5">
                <button className="rounded-lg text-xl font-bold text-black bg-white px-10 py-5">▶️ Play</button>
                <button className="rounded-lg font-bold text-xl text-white bg-gray-400 px-10 py-4">More Info</button>
            </div>
        </div>
    )
}