import React, { useContext } from 'react'
import { CounterContext } from './CounterContext'

const Counter1 = () => {
    const {count,onIncreament,onDecreament}=useContext(CounterContext);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={onIncreament}>Increase</button>
      <button onClick={onDecreament}>Decrease</button>
    </div>
  )
}

export default Counter1
