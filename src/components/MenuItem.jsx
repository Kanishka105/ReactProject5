import { formatCurrency } from "../service/helpers";
import { addItem, getCart } from "../assets/Task/CartSlice";
import { useDispatch, useSelector } from "react-redux";
import UpdateButton from "./UpdateButton";
import Button from "./Button";
export default function MenuItem({ ob }) {
  const username = useSelector((state) => state.user.username);
  const dispatch = useDispatch();
  const { cart } = useSelector(getCart);
  const cartOb = cart.find((item) => item.pizzaId === ob.id);

  function handleClick() {
    const newob = {
      quantity: 1,
      totalPrice: ob.unitPrice,
      soldOut: ob.soldOut,
      unitPrice: ob.unitPrice,
      name: ob.name,
      pizzaId: ob.id,
      customer: username,
      ingredients: ob.ingredients,
    };

    dispatch(addItem(newob));
  }
  return (
    <div className="grid sm:grid-cols-[3fr_1fr] justify-between  xs:gap-1 sm:w-90 mx-auto mb-4 border-b-2 md:w-70 border-stone-200  xs:grid-cols-1 pb-4">
      <div className="flex gap-3">
        <img src={ob.imageUrl} alt="pizza" className="w-24 h-28 rounded-md  " />
        <div>
          <h4 className="font-semibold text-lg ">{ob.name}</h4>
          {ob.ingredients.map((e, i) => (
            <span key={i} className="text-sm text-stone-700 ">
              {e}, &nbsp;
            </span>
          ))}
          <span className="font-bold text-sm block mt-2">
            {ob.soldOut ? "Sold Out" : `${formatCurrency(ob.unitPrice)}`}
          </span>
        </div>
      </div>
      <div className="xs:justify-items-end sm:self-end">
        {cartOb && (
        
            <UpdateButton pizzaId={cartOb.pizzaId} qty={cartOb.quantity} />
          
        )}

        {!ob.soldOut && !cartOb && (
          <div className="text-end">
           
            <Button
              onClick={handleClick}
              active="yellow"
              label="Add to cart"
            ></Button>
          </div>
        )}
      </div>
    </div>
  );
}
