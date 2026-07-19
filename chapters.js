const subjectName = document.getElementById("subjectName");
const chapterInput = document.getElementById("chapterInput");
const addChapterBtn = document.getElementById("addChapterBtn");
const chapterList = document.getElementById("chapterList");

const currentSubject = localStorage.getItem("currentSubject");

let subjects = JSON.parse(localStorage.getItem("subjects")) || [];

const subject = subjects.find(s => s.name === currentSubject);

if (!subject) {
    alert("Subject not found!");
    window.location.href = "subjects.html";
}

subjectName.innerText = "📚 " + subject.name;

function saveData() {
    localStorage.setItem("subjects", JSON.stringify(subjects));
}

function renderChapters() {

    chapterList.innerHTML = "";

    subject.chapters.forEach((chapter, index) => {

        const card = document.createElement("div");
        card.className = "chapter-card";

        card.innerHTML = `
            <div class="chapter-title">${chapter.name}</div>

            <div class="chapter-actions">
            <input type="checkbox" class="completeBox" ${chapter.completed ? "checked" : ""}>
<button class="deleteBtn">Delete</button>
                
            </div>
        `;

        card.querySelector(".completeBox").onchange = function () {
    chapter.completed = this.checked;

        let mission =
JSON.parse(localStorage.getItem("dailyMission")) || {

studyHours:0,
targetHours:8,

chapters:0,
targetChapters:3,

revision:0,
targetRevision:2

};

if(this.checked){

    mission.chapters++;

    createRevision(subject.name, chapter.name);

}else{

    mission.chapters--;

    if(mission.chapters < 0){
        mission.chapters = 0;
    }

}

localStorage.setItem(
    "dailyMission",
    JSON.stringify(mission)
);  
    saveData();
    renderChapters();
          
};
     card.querySelector(".deleteBtn").onclick = function () {

    if (confirm("Delete this chapter?")) {

        subject.chapters.splice(index, 1);

        saveData();

        renderChapters();

    }

}; 

        chapterList.appendChild(card);

    });

}

addChapterBtn.onclick = () => {

    const name = chapterInput.value.trim();

    if (name === "") {
        alert("Enter Chapter Name");
        return;
    }

    if (subject.chapters.includes(name)) {
        alert("Chapter already exists!");
        return;
    }

    subject.chapters.push({
    name: name,
    completed: false
});

    chapterInput.value = "";

    saveData();

    renderChapters();

};

document.getElementById("backBtn").onclick = () => {
    window.location.href = "subjects.html";
};

renderChapters();
function createRevision(subjectName, chapterName){

    let revisions =
    JSON.parse(localStorage.getItem("revisions")) || [];

    // Agar revision pehle se hai to dubara mat banao
    let exists = revisions.find(r =>
        r.subject === subjectName &&
        r.chapter === chapterName
    );

    if(exists) return;

    let nextDate = new Date();

    nextDate.setDate(nextDate.getDate() + 1);

    revisions.push({

        subject: subjectName,

        chapter: chapterName,

        revision: 1,

        totalRevision: 4,

        nextDate: nextDate.toISOString().split("T")[0],

        completed: false

    });

    localStorage.setItem(
        "revisions",
        JSON.stringify(revisions)
    );
}