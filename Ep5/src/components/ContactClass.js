

import React from "react";
class ContactClass extends React.Component {
    constructor(props) {
        super(props)
        // console.log(this.props.contact + " Constructor");
    }
    componentDidMount() {
        // console.log('CDM of ' + this.props.contact);
    }
    render() {
        const { contact } = this.props
        // console.log(this.props.contact + " Render");
        return (
            <h3>Contact : {contact}</h3>
        )
    }
}

export default ContactClass