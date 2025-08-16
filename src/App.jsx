import React from 'react'

const App = () => {
  return (
    <div>
      <h1>count : {a}</h1>

      <button onClick={() => setA(a + 1)}>Click Me</button>

    </div>
  )
}

export default App
