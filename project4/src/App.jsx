import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='p-4 bg-black h-screen'>
      <h1 className='text-yellow-300 text-2xl font-bold'>Hi</h1>
    </div>
  )
}

export default App
