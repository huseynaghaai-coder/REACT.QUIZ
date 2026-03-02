import React, { useState } from 'react'
import './App.css'
import Counter from './components/Counter'

const LogicalNot = () => {

  const [toggle, setToggle] = useState(true)
  const [counter, setCounter] = useState(0);
  const [initialCount, setInitialCount] = useState(0);
  const handleInitialCountChange = (event) => {
    setInitialCount(event.target.value);
  };
  const handleReset = () => {
    setCounter(initialCount);
  };

  return (
    <>
      <div>  <button
        onClick={() => setToggle(!toggle)}
        class="btn btn-primary mb-5">
        {toggle ? "Hide" : "Show"}
      </button>
        {toggle && (
          <p>Welcome to React</p>
        )}
      </div>
      <hr />
      <div>
      <button onClick={() => setCounter(counter - 1)}>Decrement</button>
        <button onClick={() => setCounter(counter + 1)}>Increment</button>
        <button onClick={handleReset}>Reset</button>
        <p >Count: {counter}</p>
      </div>

    </>
  )
}
export default LogicalNot