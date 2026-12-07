

import { useState } from "react"
import { Items } from "./Items"
export const Category = ({ c, showItem , setShowIndex }) => {
    // const [open, setOpen] = useState(showItem)
    return (
        <div>
            <div className="bg-red-500 flex justify-between w-[70vw] px-10 py-5 cursor-pointer" onClick={() => {
                // setOpen(!open)
                setShowIndex()
            }}>
                <h3 className="font-bold text-lg">{c.category}</h3>
                <span className="text-2xl">{open ? "⬆️" : "🔽"}</span>
            </div>
            {
                showItem &&
                <div className="bg-gray-200">
                    {
                        c.products.map(p => (
                            <Items key={p.id} product={p} />
                        ))
                    }
                </div>
            }
        </div>
    )
}