import React from 'react'
import './App.css'
import { useState } from 'react'
import TodoList from './TodoList'
import Footer from './Footer'
import Header from './Header'

const App = () => {
  const [tasks,setTasks] = useState([])

  const addTask = (task)=>{
   if(task.trim() !== ""){
    setTasks([...tasks,{id:Date.now(),text:task,done:false}])
   }
  }
  
  const toggleTask = (id)=>{
     setTasks(
      tasks.map((task)=>
        task.id===id ? {...tasks,done:!task.done}:task
      )
     );
  };

  const DeleteTask = (id)=>{
    setTasks(
      tasks.filter((task)=>task.id!==id)
    )
  }

  return (
    <div className='mainContainer'>
      <Header addTask={addTask}/>
      <TodoList tasks={tasks} toggleTask={toggleTask} DeleteTask={DeleteTask}/>
      <Footer count={tasks.length}/>
    </div>
  )
}

export default App