import { BrowserRouter } from "react-router-dom"
import { OnePro } from "../utils/mockData"
import { Provider } from "react-redux"
import appStore from "../utils/appStore"
import { act, screen, render, fireEvent } from "@testing-library/react"
import "@testing-library/jest-dom"
import { ResMenu } from "../components/RestMenu"
import Header from "../components/Header"

global.fetch = jest.fn(() => {
    return Promise.resolve({
        json: () => {
            return Promise.resolve(OnePro)
        }
    })
})

it("Should Add a Product In The Cart", async () => {
    await act(async () =>
        render(
            <BrowserRouter>
                <Provider store={appStore}>
                    <Header/>
                    <ResMenu />
                </Provider>
            </BrowserRouter>
        )
    )

    const Product = screen.getAllByTestId("AddBtn")

    // console.log(Product[0]);

    fireEvent.click(Product[0])

    const cartCount = screen.getByText(/Cart/)

    // console.log(cartCount);

    expect(cartCount).toHaveTextContent("Cart : 1")
})