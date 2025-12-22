import { useAtom } from "jotai";
import { doubledCounterAtom } from "./atoms";

export const DoubleCounter = () => {
  const [doubleCount] = useAtom(doubledCounterAtom);

  return (
    <div>
      <h1>{doubleCount}</h1>
    </div>
  );
};
