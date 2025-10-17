import React, { useState, useEffect, useContext, useRef, useReducer, useCallback, useMemo, createContext } from "react";

export const UserContext = createContext();

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    default:
      return state;
  }
}

function App() {
  const [color, setColor] = useState("red");
  const [text, setText] = useState("");

  useEffect(() => {
    console.log("Component rendered or updated");
  }, [text]);

  const user = useContext(UserContext);

  const inputRef = useRef();
  const renderCount = useRef(0);
  renderCount.current += 1;

  const [state, dispatch] = useReducer(reducer, initialState);

  const handleClick = useCallback(() => {
    dispatch({ type: "INCREMENT" });
  }, []);

  const expensiveCalculation = useMemo(() => {
    return state.count * 2;
  }, [state.count]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Color: {color}</h1>
      <button onClick={() => setColor("blue")}>Change Color</button>

      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type..."
      />
      <p>User from context: {user}</p>

      <h2>Render Count: {renderCount.current}</h2>

      <p>Reducer Count: {state.count}</p>
      <button onClick={handleClick}>Increment</button>

      <p>Memoized Value: {expensiveCalculation}</p>
    </div>
  );
}

export default App;
