import { useState } from 'react'
import '../styles/calculator.css'

const Calculator = () => {
    const [firstNumber, setFirstNumber] = useState("")
    const [secondNumber, setSecondNumber] = useState("")
    const [result, setResult] = useState("")

    const errorMsg = "Plese Enter Number in Both input Box"

    const validation = () => {
        if (firstNumber === "" || secondNumber === "") {
            alert(errorMsg)
            return true;
        }

        return false;
    }



    const handleAddition = () => {

        if (validation()) {
            return;
        };
        setResult(Number(firstNumber) + Number(secondNumber))
    };

    const handleSubraction = () => {
        if (validation()) {
            return;
        };
        setResult(Number(firstNumber) - Number(secondNumber))
    };

    const handleMultiplication = () => {
        if (validation()) {
            return;
        };
        setResult(Number(firstNumber) * Number(secondNumber))
    };

    const handleDivisiion = () => {
        if (validation()) {
            return;
        };
        setResult(Number(firstNumber) % Number(secondNumber))
    };

    return (
        <div className='container'>
            <h2>CALCULATOR</h2>
            <div className='input-container'>
                <label>ENTER THE FIRST NUMBER:</label>
                <input type="number" value={firstNumber} onChange={(event) => setFirstNumber(event.target.value)} />
            </div>

            <div className='input-container'>
                <label>ENTER THE SECOND NUMBER:</label>
                <input type="number" value={secondNumber} onChange={(e) => setSecondNumber(e.target.value)} />
            </div>

            <div className='input-container'>
                <label>RESULT:</label>
                <input type="number" readOnly value={result} />
            </div>

            <div className='button-group'>
                <button onClick={handleAddition}>+</button>
                <button onClick={handleSubraction}>-</button>
                <button onClick={handleMultiplication}>*</button>
                <button onClick={handleDivisiion}>%</button>
            </div>
        </div>
    )
}

export default Calculator
