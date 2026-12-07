import React from "react";
import ContactClass from "./ContactClass";

class UserClass extends React.Component {
    constructor(props) {
        super(props)
        // console.log(props);
        // this.state = {
        //     count: 0
        // }
        // console.log(this.props.name + " Constructor")
        this.state = {
            userInfo: null
        }
    }
    componentDidMount() {
        // console.log(this.props.name + ' Cdm');

        // Best Place For Api Calls 
        // Why??
        // Cause we follow a practice in development
        /*
        where we want that till the api gives us the response we have to show something on pages

        not like 
        the page is empty => api response came => suddenly pop up all the data

        it's not a good practice.

        right way:
        load => render some skeleton like structure => make api call => take response => rerender the page with the api response
        */

        // const res = await fetch("https://api.github.com/users/" + this.props.name)

        // const data = await res.json()

        // console.log(data);

        // this.setState({
        //     userInfo: { ...data }
        // })

        this.timer = setInterval(() => {
            console.log('Interval');
        }, 1000);
    }
    componentWillUnmount(){
        clearInterval(this.timer)
    }
    render() {
        // Destructure
        const { name, location } = this.props
        // console.log(this.props.name + " Render")
        // const { count } = this.state
        const { userInfo } = this.state
        return (
            <div className="user-card">
                {/* {console.log('Render Method')} */}
                {/* <h3>Count : {count}</h3>
                <button onClick={() => {
                    this.setState({
                        count: count + 1
                    })
                }}>Increase</button> */}

                {userInfo ? <>
                    <h3>Name : {userInfo.login}</h3>
                    <h3>Location : {location}</h3>
                    {/* <ContactClass contact={this.props.contact} /> */}
                </> : <h3>User is Empty</h3>
                }
            </div>
        )
    }
}

export default UserClass