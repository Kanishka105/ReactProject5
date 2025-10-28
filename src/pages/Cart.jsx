import Button from "../components/Button";
import Back from "../components/Back";

import { useDispatch, useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import { clearCart, getCart } from "../assets/Task/CartSlice";
import EmptyCart from "../components/EmptyCart";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart } = useSelector(getCart);
  
  const dispatch=useDispatch()
  const navigate=useNavigate()
  if(cart.length<=0) return <EmptyCart/>
 
  return (
    <div className="bg-stone-100 py-5 sm:px-10 px-4 min-h-[80vh]   ">
      <Back label="Back to menu" url="/menu"></Back>
      <div className="sm:mx-auto md:w-70 ">
        <h2 className="font-semibold text-xl text-stone-700 mt-4">
          Your cart, kannu
        </h2>

        {cart && cart.map((ob, i) => (
          <CartItem ob={ob} key={i} active={true}></CartItem>
        ))}
        <div className="flex gap-4 my-5 ">
          <Button label="order pizzas" active="yellow"  onClick={()=>navigate("/order/new")}></Button>
          <Button label="Clear cart" active="yellow" onClick={()=>dispatch(clearCart())}></Button>
        </div>
      </div>
    </div>
  );
}
