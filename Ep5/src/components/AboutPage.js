import React from "react";
import { User } from "./User.js"
import UserClass from "./UserClass.js"

// export const About = () => {
//     return <div className="aboutCont">
//         <h1>About Page</h1>
//         {/* <User name={"Nitin Func"} location={"Surat Func"} /> */}
//         <UserClass name={"Nitin class"} location={"Surat class"} />
//     </div>
// }
import { UserContext } from "../utils/UserContext.js";
class About extends React.Component {
    constructor(props) {
        super(props)
        // console.log('Parent const');
    }
    componentDidMount() {
        // console.log('Cmd Parent');
    }

    render() {
        // console.log('parent render');
        return (<div className="aboutCont">
            <h1>About Page</h1>
            <UserContext.Consumer>
                {(data) => {
                    return <span>{data.loggedIn}</span>
                }}
            </UserContext.Consumer>
            {/* <User name={"Nitin Func"} location={"Surat Func"} /> */}
            <UserClass name={"Nitin6373"} />
            {/* <UserClass name={"Second class"} contact={"Nitin2"} location={"Surat class"} /> */}
        </div>)
    }
}
export default About