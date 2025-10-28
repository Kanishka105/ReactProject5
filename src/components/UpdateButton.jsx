import { useDispatch } from "react-redux";
import { decreaseItemQuantity, deleteItem, increaseItemQuantity } from "../assets/Task/CartSlice";
import Button from "./Button";


export default function UpdateButton({qty,pizzaId}) {
    const dispatch = useDispatch(); 

  return (
   <div className="flex gap-4  sm:text-sm">
             <div className="flex gap-2 mb-2">
               <Button
                 active="qty"
                 label="+"
                 onClick={() => dispatch(increaseItemQuantity(pizzaId))}
               ></Button>
               {<p className="text-sm font-bold text-yellow-800 uppercase whitespace-nowrap">qty: {qty}</p>}
   
               <Button
                 onClick={() => dispatch(decreaseItemQuantity(pizzaId))}
                 active="qty"
                 label="-"
               ></Button>
             </div>
             <Button
               label="Delete"
               onClick={() => dispatch(deleteItem(pizzaId))}
               active="yellow"
             ></Button>
           </div>
  )
}
