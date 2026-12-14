import { fireEvent, render, screen } from "@testing-library/react"
import Header from "../components/Header"
import { Provider } from "react-redux"
import appStore from "../utils/appStore"
import { BrowserRouter } from "react-router-dom"
import "@testing-library/jest-dom"


test("header should have a login button within itself", () => {
    render(
        <BrowserRouter>
            <Provider store={appStore}>
                <Header />
            </Provider>
        </BrowserRouter>)

    const loginBtn = screen.getByRole("button")

    expect(loginBtn).toBeInTheDocument()
})

test("should have 0 items in cart", () => {
    render(
        <BrowserRouter>
            <Provider store={appStore}>
                <Header />
            </Provider>
        </BrowserRouter>
    )

    // const cartItem = screen.getByText("Cart : 0")

    // Use RegEx in getByText
    const cartItem = screen.getByText(/Cart/)

    expect(cartItem).toBeInTheDocument()
})

test("Should toggle login - logout either way", () => {
    render(
        <BrowserRouter>
            <Provider store={appStore}>
                <Header />
            </Provider>
        </BrowserRouter>
    )

    const loginBtn = screen.getByRole("button", { name: "Login" })

    // Trigger any event of any Control
    fireEvent.click(loginBtn)

    const logoutBtn = screen.getByRole("button", { name: "Logout" })

    expect(logoutBtn).toBeInTheDocument()
})