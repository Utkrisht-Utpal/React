import { useState } from 'react'
import './App.css';
import Card from './components/card.jsx';

function App() {
    const student = {
        name: "Utpal",
        age: 21,
        branch: "FSD"
    }

    return (
    <>
        <Card counter="0" studentDetails={student}  btnText="Redbull"/>
    </>
)}

export default App;