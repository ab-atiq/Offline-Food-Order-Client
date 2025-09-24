export default function Cart({ cart, placeOrder }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2 className="text-center text-2xl font-bold">Cart</h2>
      {cart.length === 0 && (
        <p className="text-center text-red-500">No items</p>
      )}
      {/* add style to cart food  */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {cart.map((item, index) => (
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
          </div>
        ))}
      </div>
      <h3 className="text-lg font-semibold text-center">Total: ${total}</h3>
      <button
        className="mt-4 bg-blue-500 text-white py-2 px-4 rounded mx-auto block"
        onClick={placeOrder}
        disabled={cart.length === 0}
      >
        Place Order
      </button>
    </div>
  );
}
