import React, { useState } from 'react'

const App = () => {
  let [cnt,setCnt]=useState(0)
  return (
    <div>
      <h1>Hello world</h1>
      <p>{cnt}</p>
      <button onClick={()=>setCnt(prev=>prev+1)}>++</button>
      <p>pro max</p>
    </div>
  )
}

export default App