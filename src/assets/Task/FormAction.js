
import { redirect } from "react-router-dom";
import { createOrder } from "../../utils/apiRestaurant";


const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(str);

export async function FormAction({ request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  
  const cart = JSON.parse(data.cart);
  cart.addIngredients=["o","p"]
 console.log("json",cart,cart.ingredients)
  const order = {
    customer: data.customer,
    phone: data.phone,
    address: data.address,
    cart,
    priority: data.priority === "on",
    position: data.position,
  };

  const errors = {};
  if (!isValidPhone(order.phone)) {
    errors.phNum = "Please give us your correct phone number.";
  }

  if (Object.keys(errors).length > 0) return errors;

  const newOrder = await createOrder(order);
  
 
  return redirect(`/order/${newOrder.id}`);

}
