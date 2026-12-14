import { render, screen, act, fireEvent } from "@testing-library/react"
import Body from "../components/Body"
import "@testing-library/jest-dom"
import { Product } from "../utils/mockData"
import { BrowserRouter } from "react-router-dom"
import { Provider } from "react-redux"
import appStore from "../utils/appStore"

// Fetch is a super power of browser 
// overhere we don't have a Browser environment.
// So we have to provide our own dummy fetch defination
global.fetch = jest.fn(() => {
    return Promise.resolve({
        json: () => {
            return Promise.resolve(Product)
        }
    })
})

it("should Iteract With Every Component and Implement Search", async () => {
    await act(async () =>
        render(
            <BrowserRouter>
                <Provider store={appStore}>
                    <Body />
                </Provider>
            </BrowserRouter>
        )
    )

    const searchBox = screen.getByRole("textbox", { name: "searchBox" })

    fireEvent.change(searchBox, { target: { value: "co" } })

    // const productCard = screen.getByRole("heading", { name: "Glamour Beauty" })

    // console.log(productCard);

    const productCard = screen.getAllByTestId("resCard")

    expect(productCard.length).toBe(5);
})