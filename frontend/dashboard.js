
async function loadDashboard() {
    await loadStreak()
    await loadWeeklyChart()
    await loadActivityGrid()
  }
  
 
  async function loadStreak() {
    try {
      const response = await fetch('/api/logs/stats/streak')
      const data = await response.json()
  
      document.getElementById('current-streak').textContent = data.streak
      document.getElementById('best-streak').textContent = data.bestStreak
      document.getElementById('total-days').textContent = data.totalDays
  
    } catch (err) {
      console.log('Streak error:', err)
    }
  }
  
  
  async function loadWeeklyChart() {
    try {
      const response = await fetch('/api/logs/stats/weekly')
      const data = await response.json()
  
      const labels = data.map(d => d.dayOfWeek)
      const scores = data.map(d => d.score)
  
      const colors = scores.map(score => {
        if (score >= 75) return '#0F6E56'
        if (score >= 50) return '#185FA5'
        if (score >= 25) return '#BA7517'
        return '#e0e0e0'
      })
  
      new Chart(document.getElementById('weekly-chart'), {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: 'Productivity Score',
            data: scores,
            backgroundColor: colors,
            borderRadius: 6,
            borderSkipped: false
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
              ticks: {
                callback: value => value + '%'
              },
              grid: {
                color: '#f0f0f0'
              }
            },
            x: {
              grid: { display: false }
            }
          }
        }
      })
  
    } catch (err) {
      console.log('Chart error:', err)
    }
  }
  
  async function loadActivityGrid() {
    try {
      const response = await fetch('/api/logs/stats/activity')
      const data = await response.json()
  
      const grid = document.getElementById('activity-grid')
  
      if (data.length === 0) {
        grid.innerHTML = '<div style="font-size:13px;color:#999">No activity yet — start logging!</div>'
        return
      }
  
      grid.innerHTML = data.map(entry => {
        const color = getActivityColor(entry.score)
        return `<div class="activity-box" style="background:${color}" title="${entry.date}: ${entry.score}%"></div>`
      }).join('')
  
    } catch (err) {
      console.log('Activity error:', err)
    }
  }
  
  function getActivityColor(score) {
    if (score >= 80) return '#216e39'
    if (score >= 60) return '#30a14e'
    if (score >= 40) return '#40c463'
    if (score >= 20) return '#9be9a8'
    return '#e0e0e0'
  }
  
  async function checkPattern() {
    const name = document.getElementById('habit-name').value.trim()
    const dayOfWeek = document.getElementById('habit-day').value
  
    if (!name || !dayOfWeek) {
      alert('Please enter a habit name and select a day!')
      return
    }
  
    try {
      const response = await fetch(`/api/habits/pattern?name=${name}&dayOfWeek=${dayOfWeek}`)
      const data = await response.json()
  
      document.getElementById('pattern-result').innerHTML = `
        <div style="background:#f9f9f9; border-radius:8px; padding:12px; border-left: 3px solid #185FA5;">
          ${data.message}
        </div>
      `
    } catch (err) {
      console.log('Pattern error:', err)
    }
  }
  
  loadDashboard()