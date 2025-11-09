import React, { useState } from 'react'
import { Form, Button, InputGroup } from 'react-bootstrap'

function AddTask({ add }) {
  const [newTask, setNewTask] = useState({
    id: "",
    text: "",
    done: false,
    date: "",
  })

  const handleChange = (e) => {
    setNewTask({
      ...newTask,
      text: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (newTask.text.trim() !== "") {
      const taskToAdd = {
        id: Date.now().toString(),
        text: newTask.text,
        done: false,
        date: new Date()
      }
      add(taskToAdd)
      setNewTask({
        id: "",
        text: "",
        done: false,
        date: "",
      })
    }
  }

  return (
    <Form onSubmit={handleSubmit} className="mb-4">
      <InputGroup>
        <Form.Control
          type="text"
          placeholder="Enter your task"
          value={newTask.text}
          onChange={handleChange}
        />
        <Button variant="primary" type="submit">
          Add
        </Button>
      </InputGroup>
    </Form>
  )
}

export default AddTask

