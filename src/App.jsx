import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import TrafficLight from './TrafficLight.jsx'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='app'>
      <h1>ramzor</h1>
      <TrafficLight/>
    </div>
  )
}

export default App
