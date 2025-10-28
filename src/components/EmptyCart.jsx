
import Back from './Back'

export default function EmptyCart() {
  return (
    <div className="min-h-[80vh] bg-stone-100 p-6">
       <Back label="Back to menu" url="/menu"></Back>
     <p className="text-am mt-2 font-semibold">Your cart is still empty. Start adding some pizzas.... 😃🙌</p>
    </div>
  )
}
