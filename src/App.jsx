import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="box">
        <h1>Vite + React</h1>
        <div className="card">
          <button onClick={() => setCount((count) => count + 1)}>
            add up count
          </button>
          <h2>count is: {count}</h2>
          <button onClick={() => setCount((count) => count - 1)}>
            sub down count
          </button>
        </div>
      </div>
    </>
  )
}

export default App
