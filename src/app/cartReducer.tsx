// A plain function:( old state, action) => new state
export function cartReducer(state: { count: number; },action: { type: any; }) {
  switch (action.type) {
    case "add":
      return { count: state.count + 1 };

    case "remove":
      return { count: Math.max(0, state.count - 1) };

    case "reset":
      return { count: 0 };

    default:
      return state;
  }
}