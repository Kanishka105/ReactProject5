import { Form, useActionData, useNavigation } from "react-router-dom";
import Button from "../components/Button";
import LabelInput from "../components/LabelInput";
import Loader from "../components/Loader";
import { useDispatch, useSelector } from "react-redux";
import { getCart } from "../assets/Task/CartSlice";
import EmptyCart from "../components/EmptyCart";
import { useState } from "react";
import { formatCurrency } from "../service/helpers";
import { fetchAddress } from "../assets/Task/userSlice";

export default function FormData() {
  const navigate = useNavigation();
  const isSubmitting = navigate.state === "submitting";
  const formError = useActionData();
  const [priority, setpriority] = useState(false);
  const dispatch = useDispatch();
 
  const {
    username,
    status: addressStatus,
    position,
    address,
    error: errorAddress,
  } = useSelector((state) => state.user);
 
  const isloadingAdress = addressStatus === "loading";
 
  const { cart } = useSelector(getCart);
  
  const x = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  if (cart.length <= 0) return <EmptyCart />;

  return (
    <div className="bg-stone-100 p-8 min-h-[80vh]">
      {isSubmitting && <Loader />}
      <h2 className="text-xl font-semibold  text-stone-600">
        Ready to order? Let's go!😃
      </h2>

      <Form method="POST" className="mx-auto sm:w-60 grid gap-4 my-8">
        <label htmlFor="customer" className="value">
        UserName
        <input
          type="text"
          defaultValue={username}
          className="form"
          name="customer"
          readOnly
         
        />
      </label>
        <div className="relative mb-4">

        <LabelInput name="phone" label="Phone Number"></LabelInput>
        {formError?.phNum && (
          <p className=" error">{formError.phNum}</p>
        )}
        </div>
        <div className="relative">
          <LabelInput
            name="address"
            label="Address"
            defVal={address}
            disabled={isloadingAdress}
          ></LabelInput>
          {!position.latitude && !position.longitude && (
            <button
              disabled={isloadingAdress}
              className="whitespace-nowrap bg-yellow-400 px-2  text-sm rounded-full py-2 absolute right-1 top-0 "
              onClick={(e) => {
                e.preventDefault();
                dispatch(fetchAddress());
              }}
            >
              Get Position
            </button>
          )}
        {addressStatus === "error" && (
          <p className="error">{errorAddress}</p>
        )}
        </div>

        <label htmlFor="priority" className=" gap-4 flex font-semibold my-4 ">
          <input
            type="checkbox"
            name="priority"
            className=" form"
            onChange={() => setpriority(!priority)}
          />
          Want to give your order priority?
        </label>
        <input type="hidden" name="cart" value={JSON.stringify(cart)}></input>
        <input
          type="hidden"
          name="position"
          value={
            position.longitude && position.latitude
              ? `${position.latitude},${position.longitude}`
              : ""
          }
        ></input>
        <div className="text-center">
          <Button
            disabled={isSubmitting || isloadingAdress}
            active="yellow"
            label={
              isSubmitting
                ? `Placing order ${formatCurrency(
                    priority ? Math.floor(x * 0.2) + x : x
                  )}`
                : "Order now"
            }
          ></Button>
        </div>
      </Form>
    </div>
  );
}
