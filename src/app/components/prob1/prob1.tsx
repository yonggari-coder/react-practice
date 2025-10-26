'use client';
import { useState } from 'react'

function ProblemOne(){
  const [count,setCount] = useState<number>(0);

  function onCountPlus(){
    setCount(count+1);
  }
  
  function checkMinus(num: number){
    if(num <= 0) return false;
    return true;
  }
  
  function onCountMinus(){
    setCount(count-1);
  }
  
  function onSetMinus(){
    if(checkMinus(count)){
      onCountMinus()
    }
  }

  return (
    <div>
      <div className={`${count>=10 ? 'text-red-500' : ''}`}> {count} 
      </div>
      <div>
        <button onClick={onCountPlus}>+1</button>
        <button onClick={onSetMinus}>-1</button>
      </div>
    </div>
  )
}

export default ProblemOne;
