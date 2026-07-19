document.querySelector(".btn").onclick = function () {
    alert("Mission Started ⚔");
};

document.getElementById("subjectsBtn").onclick = function () {
    window.location.href = "subjects.html";
};

// ===== Progress Data =====

let subjects = JSON.parse(localStorage.getItem("subjects")) || [];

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

document.getElementById("subjectCount").innerText = totalSubjects;
document.getElementById("chapterCount").innerText = totalChapters;
document.getElementById("completedCount").innerText = completedChapters;
document.getElementById("progressPercent").innerText = progress + "%";
document.getElementById("progressFill").style.width = progress + "%";
// ===== Discipline Score =====

let score = progress;

if (score < 10) score = 10;

document.getElementById("disciplineScore").innerText = score;
// ===== XP & Level =====

let xp = completedChapters * 10;

//if (mission.completed) {
   // xp += 50;
//}

let level = Math.floor(xp / 100) + 1;

let currentXP = xp % 100;

document.getElementById("level").innerText = level;

document.getElementById("xpText").innerText =
currentXP + " / 100 XP";

document.getElementById("xpFill").style.width =
currentXP + "%";

// Rank

let rank = "Recruit";

if(level >= 3) rank = "Cadet";
if(level >= 5) rank = "Warrior";
if(level >= 8) rank = "Elite Warrior";
if(level >= 12) rank = "Commander";
if(level >= 20) rank = "Legend";

document.getElementById("rankName").innerText = rank;
document.getElementById("resourceBtn").onclick = function () {
    window.location.href = "resources.html";
};
// ===== Daily Mission =====

let mission =
JSON.parse(localStorage.getItem("dailyMission")) || {

studyHours:0,
targetHours:8,

chapters:0,
targetChapters:3,

revision:0,
targetRevision:2

};

document.getElementById("studyHours").innerText =
mission.studyHours;

document.getElementById("targetHours").innerText =
mission.targetHours;

document.getElementById("todayChapters").innerText =
mission.chapters;

document.getElementById("targetChapters").innerText =
mission.targetChapters;

document.getElementById("todayRevision").innerText =
mission.revision;

document.getElementById("targetRevision").innerText =
mission.targetRevision;

document.getElementById("missionBtn").onclick = function(){

alert("⚔ Mission Started!");

};
// ===== Mission Reward =====

if (
    mission.chapters >= mission.targetChapters &&
    !mission.completed
) {

    mission.completed = true;

    localStorage.setItem(
        "dailyMission",
        JSON.stringify(mission)
    );

    showPopup(
    "🎉 Mission Complete",
    "+50 Bonus XP Earned ⚔️"
);
}
const hour = new Date().getHours();

let greeting = "Hello";

if (hour >= 5 && hour < 12) {
    greeting = "Good Morning";
} else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon";
} else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening";
} else {
    greeting = "Good Night";
}

document.getElementById("greeting").innerText =
`${greeting}, Warrior 👋`;
//function showPopup(title, message){

   // document.getElementById("popupTitle").innerText = title;

 //   document.getElementById("popupMessage").innerText = message;

  //  document.getElementById("popup").classList.remove("hidden");
//}

//document.getElementById("popupBtn").onclick = function(){

  //  document.getElementById("popup").classList.add("hidden");

//};
//showPopup(
  //  "⚔️ Warrior Study OS",
  //  "Custom Popup Working Successfully!"
//);
document.getElementById("revisionBtn").onclick = function () {
    window.location.href = "revision.html";
};
const today = new Date();

const day = today.toLocaleDateString("en-US", {
    weekday: "long"
});

const date = today.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
});

document.getElementById("todayDay").innerText = day;
document.getElementById("todayDate").innerText = date;
document.getElementById("analyticsBtn").onclick = function () {
    window.location.href = "analytics.html";
};
document.getElementById("timerBtn").onclick = function () {
    window.location.href = "timer.html";
};
document.getElementById("calendarBtn").onclick = function () {
    window.location.href = "calendar.html";
};
// ===== Today's Revision =====

let revisions =
JSON.parse(localStorage.getItem("revisions")) || [];

const todayString =
new Date().toISOString().split("T")[0];

const todayBox =
document.getElementById("todayRevisionBox");

todayBox.innerHTML = "";

const todayRevision =
revisions.filter(r =>
    !r.completed &&
    r.nextDate === todayString
);

if(todayRevision.length === 0){

    todayBox.innerHTML =
    "<p>🎉 No Revision Today</p>";

}else{

    todayRevision.forEach(r=>{

        todayBox.innerHTML += `
        <p>📘 <b>${r.subject}</b><br>
        📖 ${r.chapter}</p>
        <hr>
        `;

    });

}

document.getElementById("openCalendarBtn").onclick = function(){

    window.location.href = "calendar.html";

};
// ===== Today's Battle Plan =====

document.getElementById("battleRevision").innerText =
"🔄 Revisions : " +
mission.revision + " / " + mission.targetRevision;

document.getElementById("battleChapters").innerText =
"📚 Chapters : " +
mission.chapters + " / " + mission.targetChapters;

document.getElementById("battleHours").innerText =
"⏱ Study : " +
mission.studyHours + " / " + mission.targetHours + " hrs";

let battlePercent = Math.round(

(
(mission.revision/mission.targetRevision)+
(mission.chapters/mission.targetChapters)+
(mission.studyHours/mission.targetHours)

)/3*100

);

if(battlePercent>100){
    battlePercent=100;
}

document.getElementById("battleFill").style.width =
battlePercent + "%";

document.getElementById("battlePercent").innerText =
battlePercent + "% Mission Complete";
document.getElementById("settingsBtn").onclick = function () {
    window.location.href = "settings.html";
};