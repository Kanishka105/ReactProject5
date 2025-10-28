import { Link } from "react-router-dom";
import { IoPersonCircleSharp } from "react-icons/io5";
import SearchOrder from "./SearchOrder";
import { useSelector } from "react-redux";
export default function Header() {
  const { user } = useSelector((state) => state);
  const { username } = user;

  return (
    <div className="bg-yellow-400 uppercase py-3 sm:px-8 grid sm:grid-cols-[1.8fr_2fr_1fr] items-center grid-cols-[1.8fr_1fr_1fr] px-4 gap-1">
      <Link to="/" className="tracking-widest text-stone-700 text-xs 
      sm:text-[0.8rem] sm:font-semibold">
        FAST REACT PIZZA CO.
      </Link>

      <SearchOrder />
      <span className="text-sm font-semibold justify-self-end">
        {username || (
          <span className="text-3xl">
            <IoPersonCircleSharp />
          </span>
        )}
      </span>
    </div>
  );
}
