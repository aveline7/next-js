"use client";

import { useReducer } from "react";

type CartState = {
  count: number;
};

type CartAction =
  | { type: "add" }
  | { type: "remove" }
  | { type: "reset" };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add":
      return { count: state.count + 1 };
    case "remove":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
  }
}

export default function Cart() {
  const [state, dispatch] = useReducer(cartReducer, {
    count: 0,
  });

  return (
    <div>
      <p>Items in cart: {state.count}</p>

      <button onClick={() => dispatch({ type: "add" })}>
        +1
      </button>

      <button onClick={() => dispatch({ type: "remove" })}>
        -1
      </button>

      <button onClick={() => dispatch({ type: "reset" })}>
        Reset
      </button>
    </div>
  );
}