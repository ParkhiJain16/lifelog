const express = require("express")
const router = express.Router()
const Log = require('../models/log')

// GET - all habits derived from logs
router.get('/', async (req, res) => {
  try {
    const logs = await Log.find().sort({ date: -1 })
    res.json(logs)
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong', err: err.message })
  }
})

// GET - pattern by habit name and day of week
router.get('/pattern', async (req, res) => {
  try {
    const { name, dayOfWeek } = req.query
    const logs = await Log.find({ dayOfWeek })

    let total = 0
    let skipped = 0

    logs.forEach(log => {
      const task = log.tasks.find(t => t.name.toLowerCase() === name.toLowerCase())
      if (task) {
        total++
        if (!task.done) skipped++
      }
    })

    res.json({
      habit: name,
      dayOfWeek,
      total,
      skipped,
      message: `${skipped} out of ${total} ${dayOfWeek}s you skipped ${name}`
    })
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong', err: err.message })
  }
})

module.exports = router;