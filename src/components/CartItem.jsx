import { formatCurrency } from "../service/helpers";
import { RxCross2 } from "react-icons/rx";

import { useSelector } from "react-redux";
import UpdateButton from "./UpdateButton";
import { getCart } from "../assets/Task/CartSlice";
export default function CartItem({ ob, active }) {
  const { cart } = useSelector(getCart);
  const cartOb = cart.find((item) => item.pizzaId === ob.pizzaId);
  return (
    <div className="grid gap-4 grid-cols-2 sm:grid-cols-[2fr_1fr_2fr] items-center">
  <div className="flex gap-2 mb-2">
    <p>
      <span className="flex items-center gap-1 font-semibold">
        {ob.quantity} <RxCross2 />
      </span>
      {ob.name}
      <br />
      <span className="whitespace-normal">
        {active && ob.ingredients.join(", ")}
      </span>
    </p>
  </div>

  <strong className="sm:text-sm text-end">{formatCurrency(ob.totalPrice)}</strong>

  <div className="justify-self-end col-span-2 sm:col-span-1">
    {active && (
      <div>
        <UpdateButton pizzaId={cartOb.pizzaId} qty={cartOb.quantity} />
      </div>
    )}
  </div>
</div>

  );
}
