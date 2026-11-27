



import { useState } from 'react'
import './App.css'
function Calculatorbutton({children, className='bg-gray-200 ',onClick}){
  return ( <button  className={'rounded-full w-10 h-10 bg-gray-300 cursor-pointer shadow-md overflow-hidden active:scale-95 hover:scale-105 transition-all duration-200 ' + className} onClick={onClick}>{children}</button>)
}

function App() {
  const [curVal, setCurVal]=useState('');
  const[prevVal, setPrevVal]=useState('')
  const[op,setOp]=useState('')
  function handlesubmit(i) {
    setCurVal((prev)=> prev+i);
    
  }
  function handleclear() {
    setCurVal('')
    setPrevVal('')
    setOp('')
    
  }


  function handlebackspace() {
    setCurVal((prev) => String(prev).slice(0, -1))
  }

  function handleop(op) {
    setOp(op)
    setPrevVal(curVal)
    setCurVal('')
    
  }

  

  function handleparcent() {
    setCurVal((prev)=> prev/100)
    
  }


  function handleaEquals() {
    if (op === '+') {
      setCurVal(Number(prevVal) + Number(curVal))
      setOp('');
      setPrevVal('');
    } else if (op === '-') {
      setCurVal(Number(prevVal) - Number(curVal))
      setOp('');
      setPrevVal('');
    
    } else if (op === '÷') {
      setCurVal(Number(prevVal) / Number(curVal))
      setOp('');
      setPrevVal('');
    } else if (op === '×') {
      setCurVal(Number(prevVal) * Number(curVal))
      setOp('');
      setPrevVal('');
    }
    
  }
  
     
      
      
    
  
  return (
    <div className='min-h-screen bg-blue-300 flex items-center justify-center'>
      <div className=' bg-black p-7 rounded-md'>
        <div className='text-3xl rounded-md bg-amber-400 text-black mb-6 w-full py-2 text-right'>{curVal}</div>
        <div className='grid grid-cols-4 rounded-md gap-3 '>

          <Calculatorbutton  onClick={handleclear}>AC</Calculatorbutton>
          <Calculatorbutton onClick={handleparcent}>%</Calculatorbutton>
          <Calculatorbutton onClick={handlebackspace}>⌫</Calculatorbutton>
          <Calculatorbutton className='bg-orange-400' onClick={() => handleop('÷')} >÷</Calculatorbutton>
          <Calculatorbutton onClick={()=>handlesubmit('7')} >7</Calculatorbutton>
          <Calculatorbutton onClick={()=>handlesubmit('8')}  >8</Calculatorbutton>
          <Calculatorbutton onClick={()=>handlesubmit('9')}>9</Calculatorbutton>
          <Calculatorbutton className='bg-orange-400'onClick={() => handleop('×')} >×</Calculatorbutton> 
          <Calculatorbutton onClick={()=>handlesubmit('4')}>4</Calculatorbutton>
          <Calculatorbutton onClick={()=>handlesubmit('5')}>5</Calculatorbutton>
          <Calculatorbutton onClick={()=>handlesubmit('6')}>6</Calculatorbutton> 
          <Calculatorbutton className='bg-orange-400' onClick={() => handleop('-')}>-</Calculatorbutton>
          <Calculatorbutton onClick={()=>handlesubmit('1')}>1</Calculatorbutton>
          <Calculatorbutton onClick={()=>handlesubmit('2')}>2</Calculatorbutton>
          <Calculatorbutton onClick={()=>handlesubmit('3')}>3</Calculatorbutton>
          <Calculatorbutton className='bg-orange-400' onClick={() => handleop('+')}>+</Calculatorbutton>
          <Calculatorbutton onClick={()=>handlesubmit('00')}>00</Calculatorbutton>
          <Calculatorbutton onClick={()=>handlesubmit('0')}>0</Calculatorbutton>
          <Calculatorbutton onClick={()=>handlesubmit('.')}>.</Calculatorbutton>
          <Calculatorbutton className='bg-orange-400' onClick={handleaEquals}>=</Calculatorbutton>
        </div>
        


      </div>

    </div>
    
    
  )
}

export default App

