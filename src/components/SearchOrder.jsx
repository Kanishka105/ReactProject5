import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchOrder() {
  const [val, setVal] = useState("");
  const navigate = useNavigate();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault(); // ✅ FIXED TYPO
        if (!val) return;
        navigate(`/order/${val}`);
        setVal("");
      }}
    >
      <input
        placeholder="Search"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        type="text"
        className="w-[80%] sm:ps-3 rounded-md outline-none py-1 ps-2 text-sm"
      />
    </form>
  );
}
