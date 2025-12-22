// import { useAtom } from "jotai";
import "./App.css";
import { Counter } from "./Counter";
// import { counterAtom } from "./atoms";
import { DoubleCounter } from "./DoubleCounter";
import ShoppingCart from "./ShoppingCart";
import UserInfo from "./UserInfo";


function App() {
  // const [count] = useAtom(counterAtom);
  return (
    <div>
      {/* <h1>{count}</h1>
      <Counter />
      <DoubleCounter /> */}

      {/* <UserInfo />
       */}
      <ShoppingCart />
    </div>
  );
}

export default App;
