import { useEffect, useState } from "react"
const useResMenu =  (id) => {
    const [product, setProduct] = useState(null)
    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        const res = await fetch("https://dummyjson.com/products/" + id)

        const data = await res.json()
        console.log('using custom hook');

        setProduct(data)
    }
    return product
}
export default useResMenu