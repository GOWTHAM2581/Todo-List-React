import React from 'react'

const TodoItems = ({task,toggleTask,DeleteTask}) => {
  return (
    <li>
        <span onClick={()=>toggleTask(task.id)}
            className={task.done ? "done" : ""}>{task.text}</span>
        <button onClick={()=>DeleteTask(task.id)}>❌</button>
    </li>
  )
}

export default TodoItems