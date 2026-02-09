import React, { useState } from 'react'
import './App.css';

export const App = () => {

  const [count, setCount] = useState(0);


  const increment = () => {
    setCount((prev) => prev + 1)
  }

   const decrement = () => {
    setCount((prev) => prev - 1)
  }

  const reset = () =>{
     setCount(0)
  }


  return (
    <div className='hook'>
        <h1 className='h1'>{count}</h1>

        <div className="btn">
            <button className='btn1' onClick={increment}>+</button>
            <button className='btn2' onClick={decrement}>-</button>
            <button className='btn3' onClick={reset}>reset</button>
        </div>

    </div>
  )
}
