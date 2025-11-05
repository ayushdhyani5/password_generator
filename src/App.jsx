import React,{ useState,useCallback,useEffect,useRef } from 'react'
import './App.css'

function App() {
  const [length, setlength ]= useState(8)
  const[numberAllowed,setNumberAllowed]=useState(false);
  const[charAllowed,setcharAllowed]=useState(false);
  const[pass,setpass]=useState("");

  const passwordref=useRef(null)
 const copyPasswordToClickBoard=useCallback(()=>{
  passwordref.current?.select()
  window.navigator.clipboard.writeText(pass)
  
  
 },[pass])

  const passgenerator=useCallback(()=>{
    let passw=""
    let str="QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm"
    if(numberAllowed) str+="1234567890"
    if(charAllowed) str+="!@#$%^&*()_+{}:"
    for(let i=1;i<=length;i++){
      let char =Math.floor(Math.random()* str.length+1)
      passw+=str.charAt(char)
    }
    setpass(passw)
  },[length,numberAllowed,charAllowed,setpass])
  useEffect(()=>{passgenerator()},[length,numberAllowed,charAllowed,passgenerator])






  return (
    <>
    <div className=' w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-800 text-center'>
      <h1 className='text-white text-center my-3'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input type="text" value={pass} className='outline-none w-full py-1 my-2  bg-white rounded-lg' placeholder='password' readOnly ref={passwordref} />
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-0.1 px-2 rounded-full" onClick={copyPasswordToClickBoard}>Copy</button>
      </div>
     <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="range" min={6} max={100} value={length} className='curser-pointer' onChange={(e)=>{setlength(e.target.value)}}/>
          <label >length:{length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" defaultChecked={numberAllowed} id="numberInput" onChange={()=>{
            setNumberAllowed((prev)=>!prev)
          }} />
          <label >Numbers</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" defaultChecked={charAllowed} id="charInput" onChange={()=>{
            setcharAllowed((prev)=>!prev)
          }} />
           <label >Character</label>
        </div>
     </div>
    </div>
    </>
  )
}

export default App
