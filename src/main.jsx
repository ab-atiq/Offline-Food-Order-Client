import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ErrorPage from "./components/errorPage/errorPage.jsx";
import MainProductsPage from "./components/products/MainProductsPage.jsx";
import AppFood from "./AppFood";
import Cart from "./components/Cart.jsx";
import Orders from "./components/Orders.jsx";
import FoodCart from "./components/FoodCart.jsx";
import FoodOrders from "./components/FoodOrders.jsx";
const router = createBrowserRouter([
  {
    path: "",
    element: <App />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/products",
    element: <MainProductsPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/food",
    element: <AppFood />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/cart",
    element: <FoodCart />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/orders",
    element: <FoodOrders />,
    errorElement: <ErrorPage />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js");
}
