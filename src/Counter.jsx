import { useAtom } from "jotai";
import { counterAtom } from "./atoms";

export const Counter = () => {
  const [_, setCount] = useAtom(counterAtom);

  return (
    <div>
      <button onClick={() => setCount((prev) => prev - 1)}>Decrement</button>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
    </div>
  );
};
