function openFeatures() {
    let allElems = document.querySelectorAll('.elem')
    let fullElemPage = document.querySelectorAll('.fullElem')
    let fullElemPageBackBtn = document.querySelectorAll('.fullElem .back')

    allElems.forEach((elem) => {
        elem.addEventListener('click', () => {
            fullElemPage[elem.id].style.display = 'block'
        })
    })

    fullElemPageBackBtn.forEach((back) => {
        back.addEventListener('click', () => {
            fullElemPage[back.id].style.display = 'none'
        })
    })
}

openFeatures()

let form = document.querySelector('.addTask form')
let taskInput = document.querySelector('.addTask form #task-input')
let taskDetailInput = document.querySelector('.addTask form textarea')
let taskCheckBox = document.querySelector('.addTask form #check')
let allTask = document.querySelector('.allTask')

let currentTasks = []

if (localStorage.getItem('currentTasks')) {
    currentTasks = JSON.parse(
        localStorage.getItem('currentTasks')
    )
} else {
    console.log('Task list is empty')
}

function renderTask() {
    let sum = ''

    currentTasks.forEach((elem, idx) => {
        sum += `
      <div class="task">
        <h5>
          ${elem.task}
          <span class="${elem.imp}">imp</span>
        </h5>

        <button data-index="${idx}">
          Mark as Completed
        </button>
      </div>
    `
    })

    allTask.innerHTML = sum
}

renderTask()

form.addEventListener('submit', (e) => {
    e.preventDefault()

    let newTask = {
        task: taskInput.value,
        details: taskDetailInput.value,
        imp: taskCheckBox.checked
    }

    currentTasks.push(newTask)

    localStorage.setItem(
        'currentTasks',
        JSON.stringify(currentTasks)
    )

    renderTask()

    taskInput.value = ''
    taskDetailInput.value = ''
    taskCheckBox.checked = false
})

allTask.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        let index = e.target.dataset.index

        currentTasks.splice(index, 1)

        localStorage.setItem(
            'currentTasks',
            JSON.stringify(currentTasks)
        )

        renderTask()
    }
})

function dailyPlanner() {
    let dayplandata =
        JSON.parse(localStorage.getItem('dayplandata')) || {}

    let hours = Array.from({ length: 18 }, (elem, idx) => {
        return `${6 + idx}:00 - ${7 + idx}:00`
    })

    let dayPlanner = document.querySelector('.day-planner')

    let wholeDaySum = ''

    hours.forEach((elem, idx) => {
        let saveddata = dayplandata[idx] || ''

        wholeDaySum += `
    <div class="day-planner-card">
      <p class="time-text">${elem}</p>

      <input 
        id="${idx}" 
        type="text" 
        placeholder="..."
        value="${saveddata}"
      >
    </div>
  `
    })

    dayPlanner.innerHTML = wholeDaySum

    let dayPlannerInput =
        document.querySelectorAll('.day-planner input')

    dayPlannerInput.forEach((elem) => {
        elem.addEventListener('input', () => {
            dayplandata[elem.id] = elem.value

            localStorage.setItem(
                'dayplandata',
                JSON.stringify(dayplandata)
            )
        })
    })
}

dailyPlanner()

function motivationQuote() {
    let motivationQuote = document.querySelector('.motivation-2 h1')
    let motivationAuthor = document.querySelector('.motivation-3 h2')

    async function fetchQuotes() {
        let response = await fetch('https://api.quotable.io/random')

        let data = await response.json()

        motivationQuote.innerHTML = data.content
        motivationAuthor.innerHTML = `— ${data.author}`
    }

    fetchQuotes()
}

motivationQuote()

function pomodoroTimer() {

    let timer = document.querySelector('.pomo-timer h1')

    let startBtn = document.querySelector('.pomo-timer .start-timer')

    let pauseBtn = document.querySelector('.pomo-timer .pause-timer')

    let resetBtn = document.querySelector('.pomo-timer .Reset-timer')

    let workSession = document.querySelector('.pomodoro-fullpage .session')

    let isWorkSession = true

    let timerinterval = null

    let totalSeconds = 1500

    function updateTimer() {
        let minutes = Math.floor(totalSeconds / 60)

        let seconds = totalSeconds % 60

        timer.innerHTML =
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    }

    updateTimer()

    function starttimer() {

        clearInterval(timerinterval)

        timerinterval = setInterval(() => {

            if (totalSeconds > 0) {

                totalSeconds--

                updateTimer()

            } else {

                clearInterval(timerinterval)

                if (isWorkSession) {

                    isWorkSession = false

                    totalSeconds = 5 * 60

                    workSession.innerHTML = 'Break Session'

                    workSession.style.backgroundColor = 'var(--blue)'

                } else {

                    isWorkSession = true

                    totalSeconds = 25 * 60

                    workSession.innerHTML = 'Work Session'

                    workSession.style.backgroundColor = 'var(--green)'
                }

                updateTimer()
            }

        }, 1000)
    }

    function pauseTimer() {
        clearInterval(timerinterval)
    }

    function resetTimer() {

        clearInterval(timerinterval)

        timerinterval = null

        isWorkSession = true

        totalSeconds = 1500

        workSession.innerHTML = 'Work Session'

        workSession.style.backgroundColor = 'var(--green)'

        updateTimer()
    }

    startBtn.addEventListener('click', starttimer)

    pauseBtn.addEventListener('click', pauseTimer)

    resetBtn.addEventListener('click', resetTimer)


}

pomodoroTimer()

function dailyGoals() {

    let dailyGoalsContainer =
        document.querySelector('.daily-goals-fullpage')

    let goalsData =
        JSON.parse(localStorage.getItem('goalsData')) || []
    function renderGoals() {

        let allGoals =
            document.querySelector('.all-goals')

        let sum = ''

        goalsData.forEach((elem, idx) => {

            sum += `

        <div class="goal-card">

            <h3>${elem.text}</h3>

            <button data-index="${idx}">
                Completed
            </button>

        </div>
        `
        })

        allGoals.innerHTML = sum
    }

    let allGoals =
        document.querySelector('.all-goals')

    let sum = ''

    goalsData.forEach((elem, idx) => {
        sum += `
        <div class="goal-card">
            <h3>${elem.text}</h3>

            <button data-index="${idx}">
                Completed
            </button>
        </div>
        `
    })

    allGoals.innerHTML = sum

    let goalForm =
        document.querySelector('.goal-form')

    let goalInput =
        document.querySelector('.goal-input')

    goalForm.addEventListener('submit', (e) => {
        e.preventDefault()

        if (goalInput.value.trim() === '') return

        let newGoal = {
            text: goalInput.value
        }

        goalsData.push(newGoal)

        localStorage.setItem(
            'goalsData',
            JSON.stringify(goalsData)
        )

        renderGoals()

        goalInput.value = ''
    })

    allGoals.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            let index =
                e.target.dataset.index

            goalsData.splice(index, 1)

            localStorage.setItem(
                'goalsData',
                JSON.stringify(goalsData)
            )

            renderGoals()
        }
    })

    renderGoals()

}

dailyGoals()


function weatherfunctionality(){

let header1Date = document.querySelector('.header1 h1')
let header1Dates = document.querySelector('.header1 h2')
let header2temp = document.querySelector('.header2 h2')
let header2tempstatus = document.querySelector('.header2 h4')
let precipitation = document.querySelector('.header2 .precipitation')
let humidity = document.querySelector('.header2 .humidity')
let wind = document.querySelector('.header2 .wind')

async function weatherApiCall() {

  let response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=f239a014135c4bd38ab104323262505&q=Delhi,India`
  );

  let data = await response.json();

  console.log(data);

  header2temp.innerHTML = `${data.current.temp_c} °C`

  header2tempstatus.innerHTML = data.current.condition.text

  precipitation.innerHTML =
    `Precipitation: ${data.current.precip_mm}%`

  humidity.innerHTML =
    `Humidity: ${data.current.humidity}%`

  wind.innerHTML =
    `Wind: ${data.current.wind_kph} km/h`
}

weatherApiCall()


function timeDate() {

    const days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ]

    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ]

    setInterval(() => {

        let date = new Date()

        let dayOfWeek = days[date.getDay()]

        let hours = date.getHours()

        let minutes = date.getMinutes()

        let seconds = date.getSeconds()

        let ampm = hours >= 12 ? 'PM' : 'AM'

        hours = hours % 12

        hours = hours ? hours : 12

        header1Date.innerHTML =
            `${dayOfWeek}, ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} ${ampm}`

        header1Dates.innerHTML =
            `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`

    }, 1000)
}

timeDate()

}

weatherfunctionality()


function ChangeTheme(){
    
    let themeBtn = document.querySelector(".theme-btn")

let themes = [
  "",
  "dark-blue",
  "purple-theme",
  "green-theme",
  "light-theme",
  "red-theme"
]

let currentTheme = 0

themeBtn.addEventListener("click", () => {

  document.body.className = ""

  if(themes[currentTheme] !== ""){
    document.body.classList.add(themes[currentTheme])
  }

  currentTheme++

  if(currentTheme >= themes.length){
    currentTheme = 0
  }

})


}

ChangeTheme()