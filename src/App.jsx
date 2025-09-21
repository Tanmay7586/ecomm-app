import React from "react";
import Home from "./app/pages/Home";
import LoginPage from "./app/pages/LoginPage";
import Signup from "./app/pages/SignUpPage";
import Cart from "./app/pages/CartPage";

import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Link,
} from "react-router-dom";
import CheckoutPage from "./app/pages/CheckoutPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/cart",
    element: <Cart />,
  },
    {
    path: "/checkout",
    element: <CheckoutPage />,
  },
]);

function App() {
  return (
    <div className="App">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
