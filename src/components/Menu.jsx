import { useEffect, useState } from "react";
import axios from "axios";

export default function Menu({ addToCart }) {
  const [menu, setMenu] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/menu")
      .then((res) => setMenu(res.data));
  }, []);

  const filteredMenu = menu.filter((item) =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h2 className="text-center text-2xl font-bold text-orange-400">Menu</h2>
      <input
        type="text"
        placeholder="Search food..."
        className="border p-2 m-4 w-1/2 mx-auto block"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      {/* show order with image and full desktop mode 3 prodects show , tab mode 2 products show and phone mode 1 product show */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {filteredMenu.map((item) => (
          <div
            key={item.id}
            className="border rounded-lg p-4 flex flex-col items-center"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-32 object-cover mb-2"
            />
            <h3 className="text-lg font-semibold">{item.name}</h3>
            <p className="text-gray-600">${item.price}</p>
            <button
              onClick={() => addToCart(item)}
              className="mt-2 bg-blue-500 text-white py-1 px-4 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
