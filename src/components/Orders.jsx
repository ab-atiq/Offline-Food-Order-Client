function Orders({ orders }) {
  //   console.log("Orders component", orders);
  return (
    <div>
      <h2 className="text-center text-2xl font-bold">📦 My Orders</h2>
      {orders.length === 0 ? (
        <p className="text-center text-red-400">No orders yet.</p>
      ) : (
        <ul>
          {orders.map((o, i) => (
            <li key={i}>
              <strong>{o.items.length} items</strong> - {o.status} <br />
              <small>{new Date(o.createdAt).toLocaleString()}</small> <br />
              {o.items.map((it, idx) => (
                // product details show 1 in small screen, 2 in medium, 3 in large

                <div
                  key={idx}
                  className="inline-block w-full md:w-1/2 lg:w-1/3"
                >
                  <div className="border p-2 m-2 rounded">
                    <h1 className="font-bold">Name: {it.name}</h1>
                    <p className="text-xl">Description: {it.description}</p>
                    <p className="text-2xl">Price: {it.price}$</p>
                    <img src={it.image} alt={it.name} className="w-32 h-32" />
                  </div>
                </div>
              ))}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Orders;
