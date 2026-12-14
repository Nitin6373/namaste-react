export const Contact = ()=>{
    return (
        <div className="contactCont">
            <h1 className="font-bold text-3xl p-5 text-center">Contact Page</h1>
            <div className="formCont">
                <form action="" className="flex flex-col gap-4 items-center">
                    <input type="text" name="" placeholder="Enter Name" className="border p-5 rounded-xl w-3/6 text-xl" id="" />
                    <input type="text" name="" placeholder="Enter Email" className="border p-5 rounded-xl w-3/6 text-xl" id="" />
                    <button className="border px-8 py-4 text-xl rounded-2xl bg-pink-500 text-white">Send Details</button>
                </form>
            </div>
        </div>
    )
}
