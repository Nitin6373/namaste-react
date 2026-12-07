import { useEffect, useState } from "react"

export const User = (props) => {
    console.log(props)
    const { name, location } = props
    const [count, setCount] = useState(0)

    useEffect(()=>{
        // Start Timer
        // Executes after the component is mounted
        const timer = setInterval(() => {
            console.log('Interval');
        }, 1000)
        // For Cleanup Before Component is unmounted
        return ()=>{
            clearInterval(timer)
        }
    },[])
    return (
        <div className="user-card">
            <h1>Count : {count}</h1>
            <button onClick={() => setCount(count + 1)}>Increase</button>
            <h2>Name : {name}</h2>
            <h3>Location : {location}</h3>
            <h3>Contact : Nitin6373</h3>
        </div>
    )
}