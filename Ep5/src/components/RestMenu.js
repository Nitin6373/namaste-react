
import { useParams } from "react-router-dom"
import useResMenu from "../utils/useResMenu"
import { categoryMock } from "../utils/mockData"
import { Category } from "./Category"
import { useEffect, useState } from "react"

export const ResMenu = () => {
    const { id } = useParams()
    const product = useResMenu(id)

    /*
        There is something known as 
        single Responsibility Principle
        which states that every function , component or class should have only one purpose to follow

        like the header component's purpose is providing header section on the web page top.

        if you see right now this menu component have two purpose to follow 

        which is 
        1.Rendering Data[with or without api response]
        2.Fetch The Data

        but this practice should be avoided for good

        follow only one purpose 

        so what to do 
        we can not create another component which fetches the data and gives to this page. cause along with this data we will have some jsx also then

        so what to do
        generally we create some different function which does the task of fetch data.
        but if we create in this same page then there isn't any Advantage.

        is anything like a Function which is created in different file but we can use it in any file

        yes,
        it's Hooks
        it's just a Simple Javascript functions which is created by react developer and react provide it to us , we can import it and use it.

        Create a Custom Hook For ourself
    */

    useEffect(() => {
        fetchData()
    }, [])

    const [category, setCategory] = useState(null)
    const fetchData = async () => {
        // const res = await fetch("https://dummyjson.com/products/" + id)

        // const data = await res.json()

        // console.log(data)

        // Currently using dummy data from mockData
        setCategory(categoryMock)
    }
    console.log(category);
    // console.log(product);
    const [showIndex, setshowIndex] = useState(1)
    return (
        <div className="menuCont border p-5">
            {
                product ? <div data-testid={product.brand} className="product card p-5 w-62.5 h-80 border flex-col  gap-2 flex">
                    <h1>{product.title}</h1>
                    <h2>Photos</h2>
                    <div className="imgCont">
                        {product.images.map((img, index) => {
                            return <img className="w-35" key={index} src={img} />
                        })}
                    </div>
                    <h3>{product.brand}</h3>
                    <h3>{product.category}</h3>
                    <h3>{product.stock}</h3>
                </div> : <div className="product">
                    <h1>Invalid Product Id</h1>
                </div>
            }
            <div className="flex items-center flex-col gap-5">

                {
                    category?.map((c, index) => (
                        <Category key={c.id} c={c} setShowIndex={() => {
                            if (index !== showIndex)
                                setshowIndex(index)
                            else 
                                setshowIndex(null)
                        }} showItem={index == showIndex ? true : false} />
                    ))
                }
            </div>

        </div>
    )
}