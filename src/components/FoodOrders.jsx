import { useEffect, useState } from "react";
import Menu from "./Menu";
import Cart from "./Cart";

import {
  addToCartDB,
  getCartDB,
  clearCartDB,
  saveOrderDB,
  getOrdersDB,
} from "../utils/db";

import axios from "axios";
import Navbar from "./navbar/Navbar";
import FooterPage from "./footer/Footer";
import Orders from "./Orders";

function FoodOrders() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    getCartDB().then(setCart);
    getOrdersDB().then(setOrders);
  }, []);

  const addToCart = async (item) => {
    await addToCartDB(item);
    setCart(await getCartDB());
  };

  const placeOrder = async () => {
    const order = {
      name: "Guest",
      phone: "0000",
      items: cart,
      csrfToken: "secure123",
    };

    // save order locally
    await saveOrderDB(order);
    setOrders(await getOrdersDB());

    try {
      const res = await axios.post("http://localhost:5000/api/orders", order);
      alert("✅ Order placed online! ID: " + res.data.id);
    } catch (err) {
      alert("📴 Offline mode - order saved locally.");
    }

    // clear cart
    await clearCartDB();
    setCart([]);
  };

  return (
    <div>
      <Navbar />
      <h1 className="text-center text-2xl font-bold ">All orders food</h1>
      {/* <Menu addToCart={addToCart} /> */}
      {/* <Cart cart={cart} placeOrder={placeOrder} /> */}
      <Orders orders={orders} />
      <FooterPage />
    </div>
  );
}

export default FoodOrders;
