import { useState } from 'react'
import { generatePass } from '../components/functionality'

function App() {
	const [length, setLength] = useState(1);
	const [password, setPassword] = useState('');
	const [numbersAllowed, setNumberAllowed] = useState(false)
	const [charAllowed, setCharAllowed] = useState(false)

	return (
		<div className='p-8 bg-slate-950 h-screen flex flex-col items-center gap-4'>
			<div className='flex justify-center gap-4'>
				<textarea name="generatedPassword" id="genPass" className='text-white font-medium outline-0' readOnly
					value={password}>
				</textarea>
				<button className='text-white bg-blue-900 font-bold rounded-xl p-2 cursor-pointer'
					onClick={() => navigator.clipboard.writeText(password)}>
					Copy
				</button>
			</div>
			<div className='text-white flex gap-2'>
				<label htmlFor="slider">Length {length}:</label>
				<input type="range" name='slider' id='slider' min={2} max={16} value={length}
					onChange={(e) => {
						setLength(Number(e.target.value));
						setPassword(generatePass(length, numbersAllowed, charAllowed));
					}
					}
				/>
				<input type="checkbox" name='numberSelect' id='numberSelect' checked={numbersAllowed}
					onChange={() => {
						setNumberAllowed((prev) => !prev);		
					}}
				/>
				<label htmlFor="numberSelect">Numbers</label>
				<input type="checkbox" name='charSelect' id='charSelect' checked={charAllowed}
					onChange={() => {
						setCharAllowed((prev) => !prev);
					}} 
				/>
				<label htmlFor="charSelect">Characters</label>
			</div>
		</div>
	)
}

export default App
