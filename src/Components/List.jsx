import React from 'react'
import SingleTask from './SingleTask.jsx'
import { Row } from 'react-bootstrap'

function List({ list, deleteTask, doneTask }) {
  return (
    <Row className="g-4">
      {list.map((task) => (
        <SingleTask
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          doneTask={doneTask}
        />
      ))}
    </Row>
  )
}

export default List

