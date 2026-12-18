
export const Validate = (email, password, name = null) => {
    if (name !== null) {
        const isValidName = /^[a-zA-Z0-9_]{3,20}$/.test(name.trim())
        if (!isValidName) return "Name Is Invalid"
    }
    const isValidEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
    const isValidPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password)

    if (!isValidEmail) return "Email Is Invalid"
    if (!isValidPass) return "Password Is Invalid"
    return null
}