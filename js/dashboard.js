/* ==========================================
   LifeOS Dashboard Module
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeDashboard();

});

/* ==========================================
   Initialize Dashboard
========================================== */

function initializeDashboard(){

    updateGreeting();

    updateCurrentDate();

    updateDashboardStats();

    initializeQuickActions();

}

/* ==========================================
   Greeting
========================================== */

function updateGreeting(){

    const greeting = document.getElementById("greeting");

    if(!greeting) return;

    const hour = new Date().getHours();

    let message = "";

    if(hour < 12){

        message = "Good Morning ☀️";

    }

    else if(hour < 18){

        message = "Good Afternoon 🌤️";

    }

    else{

        message = "Good Evening 🌙";

    }

    greeting.textContent = message;

}

/* ==========================================
   Current Date
========================================== */

function updateCurrentDate(){

    const todayDate = document.getElementById("todayDate");

    if(!todayDate) return;

    const today = new Date();

    todayDate.textContent =
        today.toLocaleDateString("en-US",{

            weekday:"long",

            year:"numeric",

            month:"long",

            day:"numeric"

        });

}

/* ==========================================
   Dashboard Statistics
========================================== */

function updateDashboardStats(){

    const totalTasks =
        document.getElementById("totalTasks");

    const completedTasks =
        document.getElementById("completedTasks");

    const totalHabits =
        document.getElementById("totalHabits");

    const totalGoals =
        document.getElementById("totalGoals");

    if(totalTasks){

        totalTasks.textContent = appState.tasks.length;

    }

    if(completedTasks){

        const completed =
            appState.tasks.filter(task => task.completed).length;

        completedTasks.textContent = completed;

    }

    if(totalHabits){

        totalHabits.textContent =
            appState.habits.length;

    }

    if(totalGoals){

        totalGoals.textContent =
            appState.goals.length;

    }

}

/* ==========================================
   Quick Actions
========================================== */

function initializeQuickActions(){

    const addTask =
        document.getElementById("quickAddTask");

    if(addTask){

        addTask.addEventListener("click", () => {

            document
                .querySelector('[data-page="tasks"]')
                .click();

        });

    }

}

/* ==========================================
   Public Refresh Function
========================================== */

function refreshDashboard(){

    updateDashboardStats();

}