import { atom } from "jotai";
import { loadable } from "jotai/utils";
//this is good in compining atoms into one
export const counterAtom = atom(0);
//derived (states) atoms
export const doubledCounterAtom = atom((get) => get(counterAtom) * 2);

export const asyncUserAtom = atom(async () => {
  const response = await fetch('https://dummyjson.com/users');
  const data = await response.json();
  console.log("🚀 ~ data:", data)
  return data?.users[0];
});

export const loadableUserAtom = loadable(asyncUserAtom);
