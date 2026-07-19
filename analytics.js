document.getElementById("backBtn").onclick = function () {
    window.location.href = "dashboard.html";
};

let subjects = JSON.parse(localStorage.getItem("subjects")) || [];
let revisions = JSON.parse(localStorage.getItem("revisions")) || [];
let mission = JSON.parse(localStorage.getItem("dailyMission")) || {
    studyHours: 0,
    chapters: 0,
    revision: 0
};

let totalSubjects = subjects.length;
let totalChapters = 0;
let completedChapters = 0;

subjects.forEach(subject => {
    totalChapters += subject.chapters.length;

    subject.chapters.forEach(chapter => {
        if (chapter.completed) {
            completedChapters++;
        }
    });
});

let progress = 0;

if (totalChapters > 0) {
    progress = Math.round((completedChapters / totalChapters) * 100);
}

let xp = completedChapters * 10;
let level = Math.floor(xp / 100) + 1;

let rank = "Recruit";

if(level >= 3) rank = "Cadet";
if(level >= 5) rank = "Warrior";
if(level >= 8) rank = "Elite Warrior";
if(level >= 12) rank = "Commander";
if(level >= 20) rank = "Legend";

let today = new Date().toISOString().split("T")[0];

let todayRevision = revisions.filter(r => !r.completed && r.nextDate <= today).length;
let upcomingRevision = revisions.filter(r => !r.completed && r.nextDate > today).length;
let completedRevision = revisions.filter(r => r.completed).length;

document.getElementById("totalSubjects").innerText = totalSubjects;
document.getElementById("totalChapters").innerText = totalChapters;
document.getElementById("completedChapters").innerText = completedChapters;
document.getElementById("progressPercent").innerText = progress + "%";

document.getElementById("rank").innerText = rank;
document.getElementById("level").innerText = level;
document.getElementById("xp").innerText = xp;

document.getElementById("todayRevision").innerText = todayRevision;
document.getElementById("upcomingRevision").innerText = upcomingRevision;
document.getElementById("completedRevision").innerText = completedRevision;

document.getElementById("studyHours").innerText = mission.studyHours;
document.getElementById("todayChapters").innerText = mission.chapters;
document.getElementById("todayMissionRevision").innerText = mission.revision;
let subjectProgressList =
document.getElementById("subjectProgressList");

subjects.forEach(subject => {

    let total = subject.chapters.length;

    let completed = 0;

    subject.chapters.forEach(chapter => {

        if(chapter.completed){
            completed++;
        }

    });

    let percent = 0;

    if(total > 0){
        percent = Math.round((completed / total) * 100);
    }

    subjectProgressList.innerHTML += `
    
    <div class="subject-box">

        <p>
            <span>📚 ${subject.name}</span>
            <span>${completed}/${total}</span>
        </p>

        <div class="subject-progress">

            <div class="subject-fill"
            style="width:${percent}%"></div>

        </div>

    </div>

    `;
});

// ===== Command Center =====

let weakestSubject = "";
let lowestProgress = 101;

subjects.forEach(subject => {

    let total = subject.chapters.length;
    let completed = 0;

    subject.chapters.forEach(ch => {
        if(ch.completed) completed++;
    });

    let percent = total > 0
        ? Math.round((completed/total)*100)
        : 0;

    if(percent < lowestProgress){
        lowestProgress = percent;
        weakestSubject = subject.name;
    }

});

let resourceLock =
JSON.parse(localStorage.getItem("resourceLock")) || {};

let lockedResource =
resourceLock[weakestSubject] || "No Resource Locked";

let dueRevision =
revisions.filter(r => !r.completed && r.nextDate <= today).length;

// Priority
let priority = "🟢 LOW";

if(lowestProgress < 40 || dueRevision >= 3){
    priority = "🔴 HIGH";
}else if(lowestProgress < 70){
    priority = "🟡 MEDIUM";
}

document.getElementById("priorityStatus").innerText =
"Priority : " + priority;

document.getElementById("focusSubject").innerText =
"🎯 Focus Subject : " + weakestSubject;

document.getElementById("commanderReason").innerText =
"📉 Progress : " + lowestProgress + "%";

document.getElementById("resourceAdvice").innerText =
"📚 Locked Resource : " + lockedResource;

document.getElementById("commanderMission").innerText =
"⚔ Finish due revisions, then complete at least 2 chapters.";

const quotes = [

"Discipline beats motivation.",

"Small progress every day becomes big success.",

"Victory belongs to the consistent.",

"Today's effort builds tomorrow's rank."

];

document.getElementById("warriorQuote").innerText =
"💬 " + quotes[Math.floor(Math.random()*quotes.length)];

// ===== Daily Streak =====

let streakData =
JSON.parse(localStorage.getItem("streakData")) || {

current: 0,
best: 0,
lastDate: ""

};

const todayDate =
new Date().toISOString().split("T")[0];

if(streakData.lastDate !== todayDate){

    if(
        mission.studyHours > 0 ||
        mission.chapters > 0 ||
        mission.revision > 0
    ){

        streakData.current++;

        streakData.lastDate = todayDate;

        if(streakData.current > streakData.best){

            streakData.best = streakData.current;

        }

        localStorage.setItem(
            "streakData",
            JSON.stringify(streakData)
        );

    }

}

document.getElementById("currentStreak").innerText =
streakData.current;

document.getElementById("bestStreak").innerText =
streakData.best;