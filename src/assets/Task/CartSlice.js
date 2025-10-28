import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  cart: [],
  orderCart:[]
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action) {
      state.cart.push(action.payload);
    },
    deleteItem(state, action) {
      state.cart = state.cart.filter((item) => item.pizzaId !== action.payload);
    },

    increaseItemQuantity(state, action) {
         const item = state.cart.find((item) => action.payload === item.pizzaId);
  if (!item) return; 
  item.quantity++;
  item.totalPrice = item.quantity * item.unitPrice;
    },
    decreaseItemQuantity(state, action) {
         const item = state.cart.find((item) => action.payload === item.pizzaId);
  if (!item || item.quantity <= 1) return; 
  item.quantity--;
  item.totalPrice = item.quantity * item.unitPrice;
    },
    clearCart(state) {
      state.cart = [];
    },
    addOrderCart(state,action){
      
      state.orderCart.push(action.payload)
      
    }
  },
});
export const {
  addItem,
  deleteItem,
  increaseItemQuantity,
  decreaseItemQuantity,
  clearCart,
  addOrderCart
} = cartSlice.actions;
export default cartSlice.reducer;
export const cal = (val) => {
  return (state) => state.cart.cart.reduce((sum, item) => sum + item[val], 0);
};
export const getCart = (state) => state.cart;
export const getOrderCart=(state)=>state.cart.orderCart
