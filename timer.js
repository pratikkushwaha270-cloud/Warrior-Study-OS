// ===== Back Button =====
document.getElementById("backBtn").onclick = function () {
    window.location.href = "dashboard.html";
};

// ===== Elements =====
const timerText = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const modeBtns = document.querySelectorAll(".modeBtn");

let totalMinutes = 25;
let timeLeft = totalMinutes * 60;
let timer = null;

// Stats
let sessionCount = Number(localStorage.getItem("focusSessions")) || 0;
let focusTime = Number(localStorage.getItem("focusTime")) || 0;

document.getElementById("sessionCount").innerText = sessionCount;
document.getElementById("focusTime").innerText = focusTime;

// ===== Timer Display =====
function updateTimer() {

    let min = Math.floor(timeLeft / 60);
    let sec = timeLeft % 60;

    timerText.innerText =
        String(min).padStart(2, "0") +
        ":" +
        String(sec).padStart(2, "0");
}

updateTimer();

// ===== Start =====
startBtn.onclick = function () {

    if (timer) return;

    timer = setInterval(function () {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {

            clearInterval(timer);
            timer = null;

            alert("🎉 Focus Session Complete!");

            sessionCount++;
            focusTime += totalMinutes;

            localStorage.setItem("focusSessions", sessionCount);
            localStorage.setItem("focusTime", focusTime);

            document.getElementById("sessionCount").innerText = sessionCount;
            document.getElementById("focusTime").innerText = focusTime;

            // ===== Mission Update =====
            let mission =
                JSON.parse(localStorage.getItem("dailyMission")) || {

                    studyHours: 0,
                    targetHours: 8,

                    chapters: 0,
                    targetChapters: 3,

                    revision: 0,
                    targetRevision: 2

                };

            mission.studyHours += totalMinutes / 60;

            localStorage.setItem(
                "dailyMission",
                JSON.stringify(mission)
            );

            timeLeft = totalMinutes * 60;

            updateTimer();

        }

    }, 1000);

};

// ===== Pause =====
pauseBtn.onclick = function () {

    clearInterval(timer);

    timer = null;

};

// ===== Reset =====
resetBtn.onclick = function () {

    clearInterval(timer);

    timer = null;

    timeLeft = totalMinutes * 60;

    updateTimer();

};

// ===== Mode Change =====
modeBtns.forEach(btn => {

    btn.onclick = function () {

        clearInterval(timer);

        timer = null;

        totalMinutes = Number(this.dataset.time);

        timeLeft = totalMinutes * 60;

        updateTimer();

    };

});