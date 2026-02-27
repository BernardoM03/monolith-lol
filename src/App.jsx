import { useState } from 'react'
import './App.css'
import Canvas from './components/Canvas';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Monolith</h1>
      <h2>League of Legends Esports Visualization</h2>
      <Canvas />
    </>
  )
}

export default App
