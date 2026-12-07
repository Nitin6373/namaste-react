
export const Items = ({product})=>{
    return (
        <div className="flex justify-between border px-10 py-4 font-medium">
            <h3>{product.name}</h3>
            <h3>{product.price}</h3>
        </div>
    )
}