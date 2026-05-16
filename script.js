// Main page (All cards)
function openFeatures() {
    let elems = document.querySelectorAll('.elem');
    elems.forEach((ele, idx) => {
        ele.addEventListener('click', () => {
            document.querySelectorAll('.fullElem')[idx].style.display = 'block';
            document.querySelector('section.allElems').style.display = 'none';
            document.querySelector('nav').style.display = 'none';
            document.getElementById('main').style.paddingTop = '0';

        });
    });

    let closeBtn = document.querySelectorAll('.back');
    closeBtn.forEach((ele, idx) => {
        ele.addEventListener('click', () => {
            document.querySelectorAll('.fullElem')[idx].style.display = 'none';
            document.querySelector('section.allElems').style.display = 'block';
            document.querySelector('nav').style.display = 'block';
            document.getElementById('main').style.paddingTop = '58px';
        });
    });

    // ye block of code likhne se js aur html mein change karne per page reload hoke har baar 1st page / main page open nhi hoga, jab recent page ka kaam ho jaye toh ye block of code delete ya comment kar dena.
    // window.addEventListener('DOMContentLoaded', () => {
    //     // main cards section band
    //     document.querySelector('section.allElems').style.display = 'none';

    //     // card-1 ka full page open
    //     document.querySelectorAll('.fullElem')[0].style.display = 'block';
    // });
}
openFeatures();

// Todo List page
function todoList() {
    let currentTask = [];
    if (localStorage.getItem('currentTask')) {
        currentTask = JSON.parse(localStorage.getItem('currentTask'));
    }
    else {
        console.log('Storage is empty');
    }

    function renderTask() {
        localStorage.setItem('currentTask', JSON.stringify(currentTask));
        let sum = '';
        currentTask.forEach((ele, idx) => {
            sum += `<div class="task">
                        <div class="notHidden-div">
                            <h4>${ele.task} <span class="${ele.imp}">Imp</span></h4>
                            <div class="buttonsAndIcon">
                                <button class="markButton ${ele.isCompleted ? 'completed' : ''}">Mark As Completed</button>
                                <button class="deleteButton">Delete</button>
                                <i id="${idx}" class="ri-arrow-down-wide-line"></i>
                            </div>
                        </div>
                        <div class="hidden-div">
                            <h5>&#9658; ${ele.details}</h5>
                        </div>
                    </div>`;
        });
        document.querySelector('.todo-container .allTask').innerHTML = sum;

        function arrowIcon_markButton_Click() {
            let taskBox = document.querySelectorAll('.todo-container .allTask .task');
            let hiddenBox = document.querySelectorAll('.allTask .task .hidden-div');
            let arrowIcon = document.querySelectorAll('.buttonsAndIcon i');
            arrowIcon.forEach((ele, idx) => {
                ele.addEventListener('click', () => {
                    let isOpen = taskBox[idx].classList.contains('open');
                    // for close hidden-div
                    if (isOpen) {
                        hiddenBox[idx].style.height = hiddenBox[idx].scrollHeight + 'px';
                        requestAnimationFrame(() => {
                            hiddenBox[idx].style.height = '0px';
                        });
                        taskBox[idx].classList.remove('open');
                    }
                    // for open hidden-div
                    else {
                        hiddenBox[idx].style.height = hiddenBox[idx].scrollHeight + 'px';
                        taskBox[idx].classList.add('open');
                    }
                });
            });
            // scrollheight -> Poore content ki actual height, chahe wo hidden ho ya visible.
            // requestAnimationFrame -> “Ek frame ruk jao (≈16ms), phir height zero kar do”.

            let markBtn = document.querySelectorAll('.buttonsAndIcon .markButton');
            markBtn.forEach((btn, idx) => {
                btn.addEventListener('click', () => {
                    currentTask[idx].isCompleted = true;
                    renderTask();
                });
            });

            let deleteBtn = document.querySelectorAll('.buttonsAndIcon .deleteButton');
            deleteBtn.forEach((btn, idx) => {
                btn.addEventListener('click', () => {
                    currentTask.splice(idx, 1);
                    renderTask();
                });
            });

        }
        arrowIcon_markButton_Click();

    }
    renderTask();

    let taskInput = document.querySelector('.todo-container .addTask form input');
    let taskDetails = document.querySelector('.todo-container .addTask form textarea');
    let taskCheckbox = document.querySelector('.todo-container .addTask form input#toCheck');
    let submitBtn = document.querySelector('.todo-container .addTask form button');
    submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (taskInput.value !== "" && taskDetails.value !== "") {
            currentTask.push(
                {
                    task: taskInput.value,
                    details: taskDetails.value,
                    imp: taskCheckbox.checked,
                    isCompleted: false
                }
            );
            renderTask();
            taskInput.value = '';
            taskDetails.value = '';
            taskCheckbox.checked = false;
        }
        else {
            alert('Please fill all required fields');
        }
    });

}
todoList();

// Daily Planner page
function dailyPlanner() {

    dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || {};

    let hours = Array.from({ length: 18 }, (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`);
    let wholeDaySum = '';
    hours.forEach((ele, idx) => {
        let savedData = dayPlanData[idx] || "";
        wholeDaySum += ` <div class="day-planner-time">
                        <p>${ele}</p>
                        <input type="text" placeholder="..." value="${savedData}">
                    </div>`;
    });
    document.querySelector('.day-planner').innerHTML = wholeDaySum;

    let dayPlannerInput = document.querySelectorAll('.day-planner-time input');
    dayPlannerInput.forEach((ele, idx) => {
        ele.addEventListener('input', () => {
            dayPlanData[idx] = ele.value;
            localStorage.setItem('dayPlanData', JSON.stringify(dayPlanData));
        });
    });

}
dailyPlanner();

// Motivation page
function motivationalQuote() {
    async function fetchQuote() {
        let response = await fetch('https://dummyjson.com/quotes/random');
        let data = await response.json();

        document.querySelector('.motivation-2 h1').innerHTML = data.quote;
        document.querySelector('.motivation-3 h2').innerHTML = "- " + data.author;
    }
    fetchQuote();
    document.querySelector('.motivation-fullPage').addEventListener('click', fetchQuote);
}
motivationalQuote();

// Pomodomo Timer page
function pomodomoTimer() {
    let timer = document.querySelector('.pomo-time h1');
    let timerHeading = document.querySelector('.timer-heading');
    let totalSeconds = 25 * 60;
    let timerInterval = null;
    let isWorkSession = true;

    function updateTime() {
        let minutes = Math.floor(totalSeconds / 60);
        let seconds = totalSeconds % 60;
        timer.innerHTML = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
    updateTime();

    function startTimer() {
        if (timerInterval) return;
        else if (isWorkSession) {
            timerInterval = setInterval(() => {
                if (totalSeconds > 0) {
                    totalSeconds--;
                    updateTime();
                }
                else {
                    clearInterval(timerInterval);
                    timer.innerHTML = '5:00';
                    totalSeconds = 5 * 60;
                    isWorkSession = false;
                    timerInterval = null;
                    timerHeading.innerHTML = 'Take a break';
                    timerHeading.style.backgroundColor = 'var(--blue)'
                }
            }, 1000);
        }
        else {
            timerInterval = setInterval(() => {
                if (totalSeconds > 0) {
                    totalSeconds--;
                    updateTime();
                }
                else {
                    clearInterval(timerInterval);
                    timer.innerHTML = '25:00';
                    totalSeconds = 25 * 60;
                    isWorkSession = true;
                    timerInterval = null;
                    timerHeading.innerHTML = 'Work Session';
                    timerHeading.style.backgroundColor = 'var(--green)';
                }
            }, 1000);
        }
    }
    document.querySelector('.start-timer').addEventListener('click', startTimer);

    function pauseTimer() {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    document.querySelector('.pause-timer').addEventListener('click', pauseTimer);

    function resetTimer() {
        clearInterval(timerInterval);
        timerInterval = null;
        if (isWorkSession) totalSeconds = 25 * 60;
        else totalSeconds = 5 * 60;
        updateTime();
    }
    document.querySelector('.reset-timer').addEventListener('click', resetTimer);
}
pomodomoTimer();

// Daily Goals page
function dailyGoals() {
    let goalsList = JSON.parse(localStorage.getItem('Goals-List')) || [];
    let allList = document.querySelector('.allList');

    function renderGoals() {
        localStorage.setItem('Goals-List', JSON.stringify(goalsList));

        let sum = '';
        goalsList.forEach((ele) => {
            sum += `<div class="list ${ele.taskComplete ? 'completed' : ''}">
                    <label>
                        <input type="checkbox" class="mark-goal" ${ele.taskComplete ? 'checked' : ''}>
                        <h5>${ele.input}</h5>
                    </label>
                    <div class="list-icons">
                        ${!ele.taskComplete ? '<i class="ri-pencil-line editIcon"></i>' : ''}
                        <i class="ri-delete-bin-6-line deleteIcon"></i>
                    </div>
                </div>`;
        });
        allList.innerHTML = sum || `<h1 class="noTask">No Task Yet</h1>`;

        // Checkbox
        let completedTask = 0;
        document.querySelectorAll('label .mark-goal').forEach((checkbox, idx) => {
            checkbox.addEventListener('change', () => {
                // goalsList[idx].taskComplete = checkbox.checked;
                goalsList[idx].taskComplete = true;
                renderGoals();
            });
            if (goalsList[idx].taskComplete) {
                completedTask++;
            }
        });

        // Edit icon
        document.querySelectorAll('.editIcon').forEach((editIcon, idx) => {
            editIcon.addEventListener('click', () => {
                if (goalsList[idx].taskComplete) return;

                let newGoal = prompt('Edit your goal:', goalsList[idx].input);
                // goalsList[idx].input - ye comma lagake isliye likha hai jisse jo pehle likha tha bo default mein dikhe likha hua prompt mein.
                if (newGoal !== null && newGoal.trim() !== '') {
                    goalsList[idx].input = newGoal.trim();
                    renderGoals();
                }
                // null isliye jab user cancel karde aur '' isliye user kuch na likhe tab nhi edit hoga.
            });
        });

        // Delete icon
        let deleteIcon = document.querySelectorAll('.list-icons .deleteIcon');
        deleteIcon.forEach((icon, idx) => {
            icon.addEventListener('click', () => {
                goalsList.splice(idx, 1);
                renderGoals();
            });
        });

        // progress
        function progress() {
            let progressPercent = document.querySelector('.progress-percent');
            let loader = document.querySelector('.loader-box .loader');

            let totalTasks = goalsList.length;
            if (totalTasks === 0) {
                progressPercent.textContent = 0 + '%';
                loader.style.width = 0 + "%";
                return;
            }
            let percentage = (completedTask / totalTasks) * 100;

            let grow = parseFloat(progressPercent.textContent) || 0;
            clearInterval(window.progressInterval);
            window.progressInterval = setInterval(() => {
                if (grow < percentage) {
                    grow += 0.5;
                    if (grow > percentage) grow = percentage;
                }
                else if (grow > percentage) {
                    grow -= 0.5;
                    if (grow < percentage) grow = percentage;
                }
                progressPercent.textContent = parseFloat(grow.toFixed(2)) + '%';
                // parseFloat unnecessary zeroes hta deta hai decimal point ke baad.
                loader.style.width = grow + '%';
                if (grow === percentage) {
                    clearInterval(window.progressInterval);
                }
            }, 20);
        }
        progress();
    }
    renderGoals();

    let goalsInput = document.querySelector('.addGoals input');
    document.querySelector('.addGoals').addEventListener('submit', (e) => {
        e.preventDefault();
        if (goalsInput.value !== "") {
            goalsList.push(
                {
                    input: goalsInput.value,
                    taskComplete: false
                }
            );
            renderGoals();
            goalsInput.value = '';
        }
        else {
            alert('Please add goals...');
        }
    });
}
dailyGoals();

function weatherFunctionality() {
    let apiKey = 'c9f40b3266a9496a81b65903250310';
    let city = 'Jhansi';
    let header2Temp = document.querySelector('.header2 h2');
    let header2Condition = document.querySelector('.header2 h4');
    let uv = document.querySelector('.uv');
    let humidity = document.querySelector('.humidity');
    let wind = document.querySelector('.wind');
    let header1Location = document.querySelector('.header1 h4');

    async function weatherApiCall() {
        let response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`);
        let data = await response.json();

        header2Temp.innerHTML = `${data.current.temp_c}°C`;
        header2Condition.innerHTML = `${data.current.condition.text}`;
        uv.innerHTML = `UV: ${data.current.uv}`;
        humidity.innerHTML = `Humidity: ${data.current.humidity}`;
        wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`;
        header1Location.innerHTML = `${data.location.name}, ${data.location.region}, ${data.location.country}`;
    }
    weatherApiCall();

    let header1Date = document.querySelector('.header1 h2');
    let header1Time = document.querySelector('.header1 h1');

    function timeDate() {
        let date = new Date();

        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        let tarik = date.getDate();
        let month = monthNames[date.getMonth()];
        let year = date.getFullYear();

        const totalDaysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        let dayOfWeek = totalDaysOfWeek[date.getDay()];
        let hours = date.getHours();
        let minutes = date.getMinutes();
        let seconds = date.getSeconds();

        header1Date.innerHTML = `${String(tarik).padStart(2, '0')} ${month} ${year}`;
        if (hours > 12) {
            header1Time.innerHTML = `${dayOfWeek}, ${String(hours - 12).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} PM`;
        }
        else {
            header1Time.innerHTML = `${dayOfWeek}, ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')} AM`;
        }

        // Daily Goals Day and Date
        let dailyGoalsDate = document.querySelector('.dailyGoalsDate');
        dailyGoalsDate.innerHTML = `${dayOfWeek}, ${month} ${tarik}, ${year}`;
    }
    timeDate();

    setInterval(() => {
        timeDate();
    }, 1000);
}
weatherFunctionality();

function changeTheme() {
    let theme = document.querySelector('.theme');
    let rootElement = document.documentElement;
    let flag = 0;
    theme.addEventListener('click', () => {
        if (flag == 0) {
            rootElement.style.setProperty('--pri', '#F8F3E1');
            rootElement.style.setProperty('--sec', '#41431B');
            rootElement.style.setProperty('--ter1', '#E3DBBB');
            rootElement.style.setProperty('--ter2', '#AEB784');
            flag = 1;
        }
        else if (flag == 1) {
            rootElement.style.setProperty('--sec', '#850E35');
            rootElement.style.setProperty('--ter1', '#FFC4C4');
            rootElement.style.setProperty('--ter2', '#EE6983');
            rootElement.style.setProperty('--pri', '#FCF5EE');
            flag = 2;
        }
        else {
            rootElement.style.setProperty('--pri', '#f8f4e1');
            rootElement.style.setProperty('--sec', '#381c0a');
            rootElement.style.setProperty('--ter1', '#feba17');
            rootElement.style.setProperty('--ter2', '#74512d');
            flag = 0;
        }
    });
}
changeTheme();