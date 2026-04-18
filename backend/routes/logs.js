const express = require("express");
const router = express.Router();
const Logs = require("../models/log");

router.post('/', async (req, res) => {
    try {
      const { date, dayOfWeek, tasks, tomorrowPriority, notes } = req.body
  
      const completed = tasks.filter(t => t.done).length
      const score = Math.round((completed / tasks.length) * 100)
  
      const log = await Logs.findOneAndUpdate(
        { date },
        { date, dayOfWeek, tasks, score, tomorrowPriority, notes },
        { upsert: true, new: true }
      )
  
      res.status(201).json({ message: 'Log saved', log })
  
    } catch (err) {
      console.log('POST ERROR:', err.message)
      res.status(500).json({ message: 'Something went wrong', err: err.message })
    }
  })

router.get('/',async(req,res)=>{
    try{
        const logs = await Logs.find().sort({date:-1})
        res.json(logs)
    }catch(err){
        res.status(500).json({message: 'something went wrong',err: err.message})
    }
})

router.get('/:date',async(req,res)=>{
    try{
        const log = await Logs.findOne({date: req.params.date})

        if(!log) return res.status(404).json({message: 'No log found for this date'})
        res.json(log)
    }
    catch(err){
        res.status(500).json({message: 'Something went wrong',err: err.message})
    }
})
router.patch('/:date/tasks/:taskId', async(req,res)=>{
    try{
        const log = await Logs.findOne({date: req.params.date})

        if(!log) return res.status(404).json({ message: 'Log not found' })

        const task = log.tasks.id(req.params.taskId)
        if(!task) return res.status(404).json({ message: 'Task not found' })

        task.done = req.body.done

        const completed = log.tasks.filter(t=> t.done).length
        log.score = Math.round((completed/log.tasks.length)*100)

        await log.save();
        res.json({message: 'Task Updated',log})
    }
    catch(err){
        res.status(500).json({ message: 'Something went wrong', err: err.message })
    }
})
// GET - weekly stats for dashboard chart
router.get('/stats/weekly', async (req, res) => {
    try {
      const logs = await Logs.find().sort({ date: -1 }).limit(7)
  
      const stats = logs.map(log => ({
        date: log.date,
        dayOfWeek: log.dayOfWeek,
        score: log.score,
        totalTasks: log.tasks.length,
        completedTasks: log.tasks.filter(t => t.done).length
      }))
  
      res.json(stats)
    } catch (err) {
      res.status(500).json({ message: 'Something went wrong', err: err.message })
    }
  })
  
  // GET - streak counter
  router.get('/stats/streak', async (req, res) => {
    try {
      const logs = await Logs.find().sort({ date: -1 })
  
      let streak = 0
      let bestStreak = 0
      let currentStreak = 0
  
      for (let i = 0; i < logs.length; i++) {
        if (logs[i].score > 0) {
          currentStreak++
          bestStreak = Math.max(bestStreak, currentStreak)
        } else {
          currentStreak = 0
        }
      }
  
      streak = currentStreak
  
      res.json({ streak, bestStreak, totalDays: logs.length })
  
    } catch (err) {
      res.status(500).json({ message: 'Something went wrong', err: err.message })
    }
  })
  
  // GET - all logs for activity grid
  router.get('/stats/activity', async (req, res) => {
    try {
      const logs = await Logs.find().sort({ date: 1 })
  
      const activity = logs.map(log => ({
        date: log.date,
        score: log.score
      }))
  
      res.json(activity)
    } catch (err) {
      res.status(500).json({ message: 'Something went wrong', err: err.message })
    }
  })
module.exports = router