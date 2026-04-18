const today = new Date()

const dateOptions = {year: 'numeric', month: 'long' ,day: 'numeric'}
const dayOptions = {weekday: 'long'}

const dateString = today.toLocaleDateString('en-us',dateOptions)
const dayString = today.toLocaleDateString('en-us',dayOptions)

document.getElementById('today-date').textContent = dateString
document.getElementById('today-day').textContent = dayString + '  — end of day check-in'

let tasks = []

function previewTasks(value){
    tasks = value.split(',')
        .map(t=>t.trim())
        .filter(t=>t.length>0)
        .map(t=>({name: t, done: false}))

    renderTasks()
}
function renderTasks(){
    const preview = document.getElementById('task-preview')

    if (tasks.length === 0){
        preview.innerHTML = ''
        updateScore()
        return
    }

    preview.innerHTML = tasks.map((task,index)=> `
        <div class="task-row" onclick="toggleTask(${index})">
        <div class="task-check ${task.done ? 'done' : ''}">
        ${task.done ? '✓' : ''}
        </div>
        <div class="task-name ${task.done ? 'done' : ''}">
        ${task.name}
        </div>
    </div>
    `).join('')

    updateScore()
}

function toggleTask(index){
    tasks[index].done = !tasks[index].done
    renderTasks()
}
function updateScore(){
    if(tasks.length === 0){
        document.getElementById('score-fill').style.width = '0%'
        document.getElementById('score-text').textContent = '0%'
        return
    }

    const completed = tasks.filter(t=>t.done).length
    const score = Math.round((completed / tasks.length) * 100)

    document.getElementById('score-fill').style.width = score + '%'
    document.getElementById('score-text').textContent = score + '%'
}

async function saveLog(){
    if(tasks.length === 0){
        alert('Please add at least one task!')
        return
    }

    const notes = document.getElementById('notes').value
    const tomorrowPriority = document.getElementById('tomorrow-priority').value

    if(!tomorrowPriority){
        alert('Please add tomorrow\'s priority!')
        return
    }

    const data = {
        date: today.toISOString().split('T')[0],
        dayOfWeek: dayString,
        tasks,
        notes,
        tomorrowPriority
    }

    try{
        const response = await fetch('/api/logs',{
            method: 'POST',
            headers: {'content-type': 'application/json'},
            body: JSON.stringify(data)
        })


        const result = await response.json()
        if (response.ok) {
            alert('Log saved successfully! 🎉')
          } else {
            alert('Error: ' + result.message)
          }
    }
    catch(err){
        alert('Could not connect to server!')
    }
}

async function loadTodayLog(){
    try{
        const dateStr = today.toISOString().split('T')[0]
        const response = await fetch(`/api/logs/${dateStr}`)

        if(response.status === 404){
            return
        }
        const data = await response.json()

        if(data.log || data){
            const log = data.log || data


            const taskName = log.tasks.map(t=>t.name).join(', ')
            document.getElementById('task-input').value = taskName

            tasks = log.tasks.map(t=>({name:t.name,done:t.done,_id:t._id}))
            renderTasks()


            document.getElementById('notes').value=  log.notes || ''
            document.getElementById('tomorrow-priority').value = log.tomorrowPriority || ''
        }
    }catch(err){
        console.log('Load today error:', err)
    }
}
loadTodayLog()