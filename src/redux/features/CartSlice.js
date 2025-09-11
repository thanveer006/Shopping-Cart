import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cartItems: []
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const item = action.payload;
            const existingItem = state.cartItems.find(i => i.id === item.id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.cartItems.push({ ...item, quantity: 1 });
            }
        },

        removeFromCart: (state, action) => {
            const productId = action.payload;
            state.cartItems = state.cartItems.filter(item => item.id !== productId);
        },

        increaseQty: (state, action) => {
            const productId = action.payload;
            const item = state.cartItems.find(i => i.id === productId);
            if (item) {
                item.quantity += 1;
            }
        },

        decreaseQty: (state, action) => {
            const productId = action.payload;
            const item = state.cartItems.find(i => i.id === productId);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
        },

        resetCart: (state) => {
            state.cartItems = [];
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    resetCart,
} = cartSlice.actions;

export default cartSlice.reducer;
