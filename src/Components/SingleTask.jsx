import React from 'react'
import { Card, Button, Form } from 'react-bootstrap'
import { Col } from 'react-bootstrap'

function SingleTask({ task, deleteTask, doneTask }) {
  const formatDate = (date) => {
    if (!date) return ""
    const d = new Date(date)
    const options = { day: 'numeric', month: 'long', year: 'numeric' }
    return d.toLocaleDateString('en-US', options)
  }

  return (
    <Col md={4} sm={6} xs={12}>
      <Card className="h-100">
        <Card.Body className="d-flex flex-column">
          <Card.Title
            style={{
              textDecoration: task.done ? "line-through" : "none",
            }}
          >
            {task.text}
          </Card.Title>
          <Form.Check
            type="checkbox"
            label="done"
            checked={task.done}
            onChange={() => doneTask(task.id)}
            className="my-2"
          />
          <div className="mb-3">
            <small className="text-muted">{formatDate(task.date)}</small>
          </div>
          <Button
            variant="danger"
            className="mt-auto"
            onClick={() => deleteTask(task.id)}
          >
            delete
          </Button>
        </Card.Body>
      </Card>
    </Col>
  )
}

export default SingleTask

