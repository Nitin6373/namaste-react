import { createSlice } from "@reduxjs/toolkit";


const cartSlice = createSlice({
    name: "cart",
    initialState: {
        Items: [] 
    },
    reducers: {
        addItem: (state, action) => {
            const exist = state.Items.find(item => item.id == action.payload.id)
            if (!exist)
                state.Items.push(action.payload)
        },
        removeItem: (state, action) => {
            state.Items = state.Items.filter(item => item.id != action.payload.id)
        },
        clearCart: (state) => {
            state.Items.length = 0
        }
    }
})
export const { addItem, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer