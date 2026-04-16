import express from "express"
import cors from "cors"
import db from "./config/db.js"

const app = express()

app.use(cors())
app.use(express.json())

// create task
app.post("/task", (req, res) => {
  const { title } = req.body

  db.query(
    "INSERT INTO tasks(title) VALUES (?)",
    [title],
    (err, result) => {
      if (err) return res.json(err)
      res.json("task completed")
    }
  )
})

// read task
app.get("/task", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    if (err) return res.json(err)
    res.json(result)
  })
})

// update tasks
app.put("/tasks/:id", (req, res) => {
  const { title } = req.body
  db.query(
    "UPDATE tasks SET title=? WHERE id=?",
    [title, req.params.id],
    (err) => {
      if (err) return res.json(err)
      return res.json("Task Updated")
    }
  )
})

// delete tasks
app.delete("/task/:id", (req, res) => {
  db.query(
    "DELETE FROM tasks WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.json(err)
      res.json("Task Deleted")
    }
  )
})

app.listen(5000, () => {
  console.log("server is running on port 5000")
})