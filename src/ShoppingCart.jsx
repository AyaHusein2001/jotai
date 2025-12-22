import { useAtom } from "jotai";
import React from "react";
import { cartAtom, totalAtom } from "./shopping-cart-atoms";

const ShoppingCart = () => {
  const [cart, setCart] = useAtom(cartAtom);
  const [total] = useAtom(totalAtom);

  const addItem = (item) => {
    setCart((prev) => [...prev, item]);
  };
  const removeItem = (index) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };
  return (
    <div>
      <h1>Shopping Cart</h1>
      <ul>
        {cart.map((item, idx) => (
          <li key={idx}>
            <div>
              {item.name} : {item.price}
            </div>
            <button onClick={() => removeItem(idx)}>Remove Item</button>
          </li>
        ))}
      </ul>
      <h2>Total : {total}</h2>
      <button onClick={() => addItem({ name: "Apple", price: 1 })}>
        Add Apple
      </button>
      <button onClick={() => addItem({ name: "Banana", price: 2 })}>
        Add Banana
      </button>
    </div>
  );
};

export default ShoppingCart;
