import React, { useState } from 'react'

const App = () => {
  const[input, setInput]=useState("");
  const buttons = [
    "C", "Del", "%", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".","="
  ]
  const handleClick = (btn)=>{
    if(btn==="C"){
      
         setInput("0");
      
     
    }else if(btn==="Del"){
      if(input==="0"){
        setInput("0")
      }else{
        setInput(input.slice(0, -1))
      }
    }
    else if(btn==="="){
      try { setInput(eval(input).toString()); } 
      catch { setInput("Error"); }
    }else {
      if (input === "0" && btn !== ".") {  
      setInput(btn);
    } else if (input === "" && (btn === "+" || btn === "*" || btn === "/" || btn === "%")) {
      return;
    } else {
      setInput(input + btn);
    }
     
    }
  }
  return (
    <div className='w-full h-screen bg-pink-300 flex items-center justify-center'>
      
      <div className='w-96 h-[560px] bg-pink-50 rounded-3xl shadow-lg p-8 pt-15'>

        <div className='w-full h-16'>
          <input 
            type="text"
            readOnly
            value={input}
            className='bg-pink-100 w-full h-full text-pink-400 rounded-4xl px-3 border-0 outline-none text-end pr-10 shadow-lg'
          />
        </div>
        <div className=' w-full  p-2 mt-5'>
          <div className='grid grid-cols-4 gap-2 '>
            {buttons.map((btn, i) => (
      <button
        key={i}
        onClick={()=>handleClick(btn)}
        className={`p-5 rounded-full font-bold text-xl text-pink-500 uppercase shadow-lg cursor-pointer flex items-center justify-center 
          ${(btn==="=")?"bg-pink-300 col-span-2 hover:bg-pink-400":"bg-pink-50 hover:bg-pink-200  "}

          `}
      >
        {btn}
      </button>
       ))}
            
            
          </div>
          
          
        </div>

      </div>

    </div>
  )
}

export default App