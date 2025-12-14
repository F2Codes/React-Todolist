import { useState } from "react"
import { FaCheck } from "react-icons/fa";

export interface ITodolistItem {
  title: string,
  done: boolean
}

function TodolistItem({ title, done }: ITodolistItem) {
    const [isDone,setIsDone] = useState(done)
  return (
     <div className="todolist-item">
          <button onClick={() => setIsDone(!isDone)}>
                {isDone && <FaCheck />}
          </button>
            {isDone ? <s>
               {title}
            </s> : <span>
               {title}
              </span>}
           
          </div>
  )
}

export default TodolistItem