import { atom } from "jotai";

export const cartAtom = atom([]);
export const totalAtom = atom((get) => {
  const cart = get(cartAtom);
  return cart.reduce((total, item) => total + item.price, 0);
});
