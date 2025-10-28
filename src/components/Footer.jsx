import { IoIosArrowDroprightCircle } from "react-icons/io";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { formatCurrency } from "../service/helpers";
import { cal } from "../assets/Task/CartSlice";
export default function Footer() {
  const totalCartQty = useSelector(cal("quantity"));
  const totalPriceValue = useSelector(cal("totalPrice"));
  if (!totalCartQty) return null;
  return (
    <div className="bg-stone-800 text-stone-200 px-8 flex items-center justify-between py-6 text-sm font-bold">
      <p>
        {totalCartQty} PIZZAS {formatCurrency(totalPriceValue)}
      </p>

      <Link to="/cart" className="flex">
        OPEN CART
        <span className=" ml-2 text-xl  ">
          <IoIosArrowDroprightCircle />
        </span>
      </Link>
    </div>
  );
}
