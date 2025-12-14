import { useEffect, useState } from 'react'
import  './App.css'
import TodolistItem, { type ITodolistItem } from './components/TodolistItem'


const TodolistData: ITodolistItem[] = [
  {
    title: "Learn React",
    done: false
  },
  {
    title: "Cook dinner",
    done: true
  },
  {
    title: "Watch movies",
    done: false
  }
]



function App() {
  const [todolistdData, setTodolistData] = useState(TodolistData)
  const [fieldValue, setFieldValue] = useState("")

  const handle_submit = (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
      const new_item:ITodolistItem = {
        done: false,
        title: fieldValue
      }
  const new_todolistData = todolistdData.concat(new_item)
  setTodolistData(new_todolistData)
  setFieldValue("")

  localStorage.setItem('todolist_data', JSON.stringify(new_todolistData))
  }

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('todolist_data') || '""')
    if(data) {
    setTodolistData(data)
  }
  }, [])

  useEffect(() => {
    if(fieldValue) {
      localStorage.setItem('field_value', fieldValue)
    }

    const old_fieldValue = localStorage.getItem('field_value')
    setFieldValue(old_fieldValue || '')
  }, [fieldValue])
  console.log(fieldValue)
  return <>
    {
      todolistdData.map((item,index) => 
        <TodolistItem title={item.title} done={item.done} key={index} />)
    }

    <form onSubmit={handle_submit} className='add-form'>
      <input onChange={(e) => setFieldValue(e.target.value)} value={fieldValue} type="text"placeholder='What do you want to do?'/>
      <button>Add</button>
    </form>
  </>
}

export default App