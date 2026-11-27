import express from 'express'
import Task from '../models/Task.js'

const router = express.Router()

// GET /api/tasks - list all tasks (newest first)
router.get('/', async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 })
  res.json(tasks)
})

// POST /api/tasks - create a task
router.post('/', async (req, res) => {
  const { title } = req.body
  if (!title || !title.trim()) {
    return res.status(400).json({ message: 'Title is required' })
  }
  const task = await Task.create({ title })
  res.status(201).json(task)
})

// PATCH /api/tasks/:id - toggle completed
router.patch('/:id', async (req, res) => {
  const task = await Task.findById(req.params.id)
  if (!task) return res.status(404).json({ message: 'Task not found' })
  task.completed = !task.completed
  await task.save()
  res.json(task)
})

// DELETE /api/tasks/:id - delete a task
router.delete('/:id', async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id)
  if (!task) return res.status(404).json({ message: 'Task not found' })
  res.json({ message: 'Task deleted' })
})

export default router
