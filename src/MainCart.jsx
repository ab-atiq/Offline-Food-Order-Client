import { useEffect, useState } from "react";
import Menu from "./components/Menu";
import Cart from "./components/Cart";
import { addToCartDB, getCartDB, clearCartDB } from "./utils/db";
import axios from "axios";
import Navbar from "./components/navbar/Navbar";
import FooterPage from "./components/footer/Footer";

function MainCart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    getCartDB().then(setCart);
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

    try {
      const res = await axios.post("http://localhost:5000/api/orders", order);
      alert("Order placed! ID: " + res.data.id);
      await clearCartDB();
      setCart([]);
    } catch (err) {
      alert("Failed (offline?) - saved in IndexedDB.");
    }
  };

  return (
    <div>
      <Navbar />
      {/* <h1 className="text-center text-2xl font-bold ">
        🍔 Offline Food Ordering
      </h1>
      <Menu addToCart={addToCart} /> */}
      <Cart cart={cart} placeOrder={placeOrder} />
      <FooterPage />
    </div>
  );
}

export default MainCart;
