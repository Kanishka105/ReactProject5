import { useNavigate } from "react-router-dom";

import { IoIosArrowRoundBack } from "react-icons/io";
export default function Back({ url, label }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(url)}
      className="text-blue-500 font-semibold flex gap-1 hover:underline"
    >
      <span className="text-2xl">
        <IoIosArrowRoundBack />{" "}
      </span>
      {label}
    </button>
  );
}
