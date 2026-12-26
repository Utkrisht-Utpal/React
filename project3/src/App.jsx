import { useState } from 'react'
import './App.css'

function App() {
	const [color, setColor] = useState("red")

	return (
		<div className="w-full h-screen duration-200" style={{ backgroundColor: color }}>
			<div className="flex flex-wrap justify-center gap-3 px-3 py-2 ">
				<button className="outline-none px-4 py-1 rounded-full bg-white shadow-lg" onClick={() => { setColor("red") }}>Red</button>
				<button className="outline-none px-4 py-1 rounded-full bg-white shadow-lg" onClick={() => { setColor("blue") }}>Blue</button>
				<button className="outline-none px-4 py-1 rounded-full bg-white shadow-lg" onClick={() => { setColor("cyan") }}>Cyan</button>
				<button className="outline-none px-4 py-1 rounded-full bg-white shadow-lg" onClick={() => { setColor("teal") }}>Teal</button>
				<button className="outline-none px-4 py-1 rounded-full bg-white shadow-lg" onClick={() => { setColor("grey") }}>Grey</button>
				<button className="outline-none px-4 py-1 rounded-full bg-white shadow-lg" onClick={() => { setColor("pink") }}>Pink</button>
				<button className="outline-none px-4 py-1 rounded-full bg-white shadow-lg" onClick={() => { setColor("cornsilk") }}>Cornsilk</button>
			</div>
		</div>
	)
}

export default App
