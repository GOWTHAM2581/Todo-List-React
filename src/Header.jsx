import React, { use } from 'react'
import { useState } from 'react'

const Header = ({addTask}) => {
    const [input,setInput] = useState("")
    const handleSubmit = (e)=>{
      e.preventDefault();
      addTask(input)
      setInput("")
    }
  return (
    <div>
        <h1>ToDo list App</h1>
        <form onSubmit={handleSubmit}>
            <input
            className='searchBox'
            type='text' 
            placeholder='Enter Your Task...'
            value={input}
            onChange={(e)=>setInput(e.target.value)}
            /><br></br>
            <button className='button-64' type='submit'>Add Task</button>
        </form>
    </div>
  )
}

export default Header