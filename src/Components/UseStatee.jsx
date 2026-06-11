import React, { useState } from 'react'

const UseStatee = () => {
    const[count, setCount] = useState(0)
    const[title, setTitle] = useState("Click ME")

  return (
    <div>
      <h1>Count - {count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
      <button onClick={()=>setCount(count-1)}>Decrement</button>

      <button onClick={()=>setTitle("Clickedd")}>{title}</button>
    </div>
  )
}

export default UseStatee
