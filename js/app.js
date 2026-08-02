/* ==========================================
   LifeOS Application Core
   app.js
========================================== */

/* ==========================================
   Global Application State
========================================== */

const appState = {

    tasks: [],

    habits: [],

    goals: [],

    settings: {

        theme: "light"

    }

};


/* ==========================================
   Application Initialization
========================================== */

document.addEventListener("DOMContentLoaded", initializeApp);


/* ==========================================
   Initialize Application
========================================== */

function initializeApp() {

    console.log("🚀 LifeOS Started");

    initializeModules();

}


/* ==========================================
   Initialize All Modules
========================================== */

function initializeModules() {

    if (typeof initializeDashboard === "function") {

        initializeDashboard();

    }

    if (typeof initializeTasks === "function") {

        initializeTasks();

    }

}


/* ==========================================
   Get Application State
========================================== */

function getAppState() {

    return appState;

}


/* ==========================================
   Refresh Entire UI
========================================== */

function refreshApplication() {

    if (typeof refreshDashboard === "function") {

        refreshDashboard();

    }

    if (typeof renderTasks === "function") {

        renderTasks();

    }

}


/* ==========================================
   Reset Application
========================================== */

function resetApplication() {

    appState.tasks = [];

    appState.habits = [];

    appState.goals = [];

    refreshApplication();

}


/* ==========================================
   Debug Helpers
========================================== */

window.lifeOS = {

    state: appState,

    reset: resetApplication,

    refresh: refreshApplication,

    getState: getAppState

};