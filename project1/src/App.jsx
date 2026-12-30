import Greet from "./index";
import { useState } from "react";

function isValid(value) {
    return value >= 0 && value <= 20;
}

function App() {

    const [counter, setCounter] = useState(0);

    const addValue = () => {
        const nextValue = counter + 1;
        if (!isValid(nextValue)) return;

        setCounter(nextValue);
    }

    const removeValue = () => {
        const nextValue = counter - 1;
        if (!isValid(nextValue)) return;
        
        setCounter(nextValue);
    }

    return (
        <>
            <h1>Hi, I am Utkrisht Utpal</h1>
            <h2>Counter value: {counter} </h2>

            <button onClick={addValue}>Add Value {counter}</button>
            <button onClick={removeValue}>Remove Value {counter}</button>
            <Greet />
        </>
    )
}

export default App;
