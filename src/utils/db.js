/* import { openDB } from "idb";

export const initDB = async () => {
  return openDB("FoodDB", 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("cart")) {
        db.createObjectStore("cart", { keyPath: "id", autoIncrement: true });
      }
    },
  });
};

export const addToCartDB = async (item) => {
  const db = await initDB();
  await db.add("cart", item);
};

export const getCartDB = async () => {
  const db = await initDB();
  return await db.getAll("cart");
};

export const clearCartDB = async () => {
  const db = await initDB();
  await db.clear("cart");
};
 */

import { openDB } from "idb";

const dbPromise = openDB("foodApp", 2, {
  upgrade(db, oldVersion) {
    if (!db.objectStoreNames.contains("cart")) {
      db.createObjectStore("cart", { keyPath: "id" });
    }
    if (!db.objectStoreNames.contains("orders")) {
      db.createObjectStore("orders", { keyPath: "id", autoIncrement: true });
    }
  },
});

// Cart functions
export const addToCartDB = async (item) => {
  const db = await dbPromise;
  await db.put("cart", item);
};
export const getCartDB = async () => {
  const db = await dbPromise;
  return await db.getAll("cart");
};
export const clearCartDB = async () => {
  const db = await dbPromise;
  await db.clear("cart");
};

// Orders functions
export const saveOrderDB = async (order) => {
  const db = await dbPromise;
  await db.add("orders", order);
};
export const getOrdersDB = async () => {
  const db = await dbPromise;
  return await db.getAll("orders");
};
export const clearOrdersDB = async () => {
  const db = await dbPromise;
  await db.clear("orders");
};
