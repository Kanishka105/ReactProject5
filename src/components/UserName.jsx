import { useDispatch } from "react-redux";
import { updateName } from "../assets/Task/userSlice";
import { useState } from "react";
import Button from "./Button";
import { useNavigate } from "react-router-dom";

export default function UserName() {
  const navigate=useNavigate();
  const [username, setUsername] = useState("");
  const dispatch = useDispatch();
  function handleSubmit(e) {
    e.preventDefault();

if (username) {
    dispatch(updateName(username));
    navigate("/menu");
  }
    }
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your Full Name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="input mb-5"
      ></input>
      {username !== "" && (
        <div>
          <Button label="Start ordering" active="yellow" ></Button>
        </div>
      )}
    </form>
  );
}
