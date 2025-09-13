import React from 'react'
import TodoItems from './TodoItems'

const TodoList = ({tasks,toggleTask,DeleteTask}) => {
  return (
    <ul>
        {tasks.length === 0 ? (<p>NO Tasks Added Yet</p>) :
        (
            tasks.map((task)=>(
                <TodoItems 
                key={task.id}
                task={task}
                toggleTask={toggleTask}
                DeleteTask={DeleteTask}
                />
            ))
        )
        }
    </ul>
  )
}

export default TodoList