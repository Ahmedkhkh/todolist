import React, { useState } from 'react'
import List from './Components/List.jsx'
import AddTask from './Components/AddTask.jsx'

const list = [
  { id: "0", text: "Apply for US Visa", done: false, date: new Date() },
  { id: "1", text: "Eat Healthy", done: false, date: new Date() },
  { id: "2", text: "Go to the gym", done: true, date: new Date() },
]

function App() {
  const [listOfTasks, setList] = useState(list)

  const add = (task) => {
    const addedList = [...listOfTasks, task]
    setList(addedList)
  }

  const doneTask = (id) => {
    const updatedList = listOfTasks.map((task) => {
      if (task.id === id) {
        return { ...task, done: !task.done }
      }
      return task
    })
    setList(updatedList)
  }

  const deleteTask = (id) => {
    const filteredList = listOfTasks.filter((task) => task.id !== id)
    setList(filteredList)
  }

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">To Do List</h1>
      <AddTask add={add} />
      <List list={listOfTasks} deleteTask={deleteTask} doneTask={doneTask} />
    </div>
  )
}

export default App

