import { render, screen } from "@testing-library/react";
import { Contact } from "../components/Contact";
import "@testing-library/jest-dom"


// For Grouping Related Test Cases use describe
describe("Test Cases For Contact Page", () => {
    // It and test are same keyword for creating test case
    // There is no difference in execution of both of them
    it("unit Test of Contact page", () => {
        render(<Contact />)

        const head = screen.getByRole("heading")

        expect(head).toBeInTheDocument()
    })

    test("button Loaded or not", () => {
        render(<Contact />)

        const btn = screen.getByRole("button")

        expect(btn).toBeInTheDocument()
    })
    test("find by text", () => {
        render(<Contact />)

        const btn = screen.getByText("Send Details")

        expect(btn).toBeInTheDocument()
    })
})