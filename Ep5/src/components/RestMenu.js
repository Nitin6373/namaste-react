
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
export const ResMenu = () => {
    const { id } = useParams()
    const [product, setProduct] = useState(null)

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        const res = await fetch("https://dummyjson.com/products/" + id)

        const data = await res.json()

        console.log(data)

        setProduct(data)
    }
    return (
        <div className="menuCont">
            {
                product ? <div className="product card">
                    <h1>{product.title}</h1>
                    <h2>Photos</h2>
                    <div className="imgCont">
                        {product.images.map((img, index) => {
                            return <img height={100} key={index} src={img} />
                        })}
                    </div>
                    <h3>{product.brand}</h3>
                    <h3>{product.category}</h3>
                    <h3>{product.stock}</h3>
                </div> : <div className="product">
                    <h1>Invalid Product Id</h1>
                </div>
            }

        </div>
    )
}