import { useState } from "react";
import CartItem from "../components/CartItem";


import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../service/helpers";
import { getOrder } from "../utils/apiRestaurant";
import { useLoaderData, useParams } from "react-router-dom";


export default function Order() {
  const order = useLoaderData();
 const [isPriority, setIsPriority] = useState(order.priority);
  const { id } = useParams();
  const estimateDelivery = order.estimatedDelivery;
  const cart=order.cart;
  
  
  const leftMin = calcMinutesLeft(estimateDelivery);
  const x = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const priorityPrice = isPriority ? Math.floor(x*0.2) : 0;
  const tPay = x + priorityPrice;
  return (
    <div className="p-8 section">
      <div className="flex justify-between">
        <h1 className="font-bold font-lg tracking-wide ">Order# {id} status</h1>
        <div className="gap-4 flex text-sm font-semibold">
          {!isPriority&&<button className="bg-red-600 text-white p-2 rounded-full" onClick={()=>setIsPriority(true)}>Priority</button>}
          <button className="bg-green-600 text-white p-2 rounded-full text-xs sm:text-sm">Preparing order</button>
        </div>
      </div>

      <div className="bg-stone-300 my-8 py-4 px-4 rounded-md flex justify-between">
        <h3 className="font-semibold">Only {leftMin} minutes left🍕</h3>
        <p className="text-sm text-stone-800">(Estimated delivery: {formatDate(estimateDelivery)})</p>
      </div>
      {cart && cart.map((ob, i) => <CartItem ob={ob} key={i} active={false}></CartItem>)}
      <ul className="bg-stone-300 my-8 py-4 px-4 rounded-md">
        <li >
          Price pizza: <strong>{formatCurrency(x)}</strong>
        </li>
        {isPriority&& (
          <li>
            Price priority:{" "}
            <strong>{formatCurrency(priorityPrice)}</strong>
          </li>
        )}
        <li>
          To pay on delivery: <strong>{formatCurrency(tPay)}</strong>
        </li>
      </ul>
     
    </div>
  );
}
export async function OrderLoader({ params }) {
  const order = await getOrder(params.id);
  return order;
}
