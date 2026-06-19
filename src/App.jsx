import React, { useState } from 'react'
import "tailwindcss";
import "./index.css";

const App = () => {
  const [title, settitle] = useState('')
  const [detail, setdetail] = useState('')
  const [task, settask] = useState([])
  const submitHandler=(e)=>{
    e.preventDefault()
    const copyTask=[...task,];
    copyTask.push({title,detail})
    settask(copyTask)
    console.log(copyTask)
    console.log('submitted')
    settitle('')
    setdetail('')
  }
  
  return (
    <div className='h-screen lg:flex bg-black text-white'>
    
        <form onSubmit={(e)=>{
            submitHandler(e);
        }} 
        className='flex lg:w-1/2 gap-4 flex items-start p-10 flex-col w-1/2'>
           {/* first input */}
          <input 
          type="text" placeholder='enter Tasks heading' 
        className='px-5 w-full  py-2 boredr-2 rounded '
        value={title}
        onChange={(e)=>{
          settitle(e.target.value)
        }}/>
          {/* second input */}
        <input
         type="text" 
        className='px-5  w-full h-20 py-2 border-2 rounded '
        placeholder='write details'
        value={detail}
        onChange={(e)=>{
          setdetail(e.target.value)
        }}/>
        <button className='bg-white text-black  w-full px-5 py-2 rounded'>Add Notes</button>

      </form>
      <div className=' lg:border-l-2 lg:w-1/2 p-10'>
      <h1>your notes</h1>
      <div className='flex flex-wrap overflow-auto h-full gap-5 mt-5'>
        {task.map(function(elem,idx){
          return <div  key={idx} className='h-52 text-black w-40  bg-cover rounded-xl p-8 bg-[url(https://imgs.search.brave.com/8jY1oFptXjvQhTzns0SA4hMBuMoeKventXxDEdEtgFM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTkv/OTA4LzA1OS9zbWFs/bC9wb3N0LW5vdGUt/cmVtaW5kZXItbWVt/by1wYXBlci1mcmVl/LXBuZy5wbmc)]'>
            <h3 className='leading-snug text-xl font-bold'>{elem.title }</h3>
            <p className='mt-2 leading-tight text-gray-500'>{elem.detail}</p>
          </div>
        })}

      </div>
        
      </div>
    </div>
  )
}

export default App