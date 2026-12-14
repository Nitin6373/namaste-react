import { useDispatch } from "react-redux"
import { addItem } from "../utils/cartSlice";

export const Items = ({ product }) => {
    const dispatch = useDispatch();
    const handleAdd = () => {
        dispatch(addItem({...product}))
    }
    return (
        <div className="flex justify-between border px-10 py-4 font-medium">
            <h3>{product.name}</h3>
            <h3>{product.price}</h3>
            <button data-testid={"AddBtn"} onClick={handleAdd}>Add</button>
        </div>
    )
}