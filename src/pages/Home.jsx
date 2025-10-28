import { useSelector } from "react-redux";
import UserName from "../components/UserName";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
export default function Home() {
  const navigate=useNavigate()
  const username=useSelector((state)=>state.user.username)
  return (
    <div className="section py-32 text-center">
      <div>
        <h3 className="text-stone-800 mb-2 text-3xl font-bold">The best pizza.</h3>
        <strong className="text-yellow-500 sm:text-4xl font-medium text-lg">
          Straight out of the oven, Straight to you.
        </strong>
      </div>
      <p className="sm:text-xl text-gray-700 my-6 text-sm">👋Welcome! PLease start by telling us your name:</p>
   
      {username==""?<UserName/>:<Button onClick={()=>navigate("/menu")} active="yellow" label={`Continue ordering, ${username}`}></Button>}
    </div>
  );
}
