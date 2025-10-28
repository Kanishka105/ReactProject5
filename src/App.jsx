import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Cart from "./pages/Cart";
import AppLayout from "./pages/AppLayout";
import Home from "./pages/Home";
import Menu, { MenuLoader } from "./pages/Menu";
import Error from "./pages/Error";
import Form from "./pages/FormData";
import { FormAction } from "./assets/Task/FormAction";
import Order, { OrderLoader } from "./pages/Order";
const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement:<Error/>,
    children: [
      {
        path: "cart", 
        element: <Cart />,
      },
        {
        index:true,
        element: <Home />,
      },
       {
        path: "menu", 
        element: <Menu />,
        loader:MenuLoader,
        errorElement:<Error/>
      },
      {
        path: "order/new", 
        element: <Form/>,
        action:FormAction,
      },
      {
        path: "order/:id", 
        element: <Order/>,
        loader:OrderLoader,
        errorElement:<Error/>
       
      },
      
    ],
  },
]);

export default function App() {
  
  return <RouterProvider router={router} />;
}
