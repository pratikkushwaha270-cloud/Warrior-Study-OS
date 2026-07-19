
const input = document.getElementById("subjectInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("subjectList");

let subjects = JSON.parse(localStorage.getItem("subjects")) || [];

function saveSubjects() {
    localStorage.setItem("subjects", JSON.stringify(subjects));
}

function renderSubjects() {

    list.innerHTML = "";

    subjects.forEach((subject, index) => {

        const card = document.createElement("div");
        card.className = "subject-card";

        card.innerHTML = `
            <div class="subject-info">
                <h2>📚 ${subject.name}</h2>
                <p>${subject.chapters.length} Chapters</p>
            </div>

            <div class="subject-actions">
                <button class="openBtn">Open</button>
                <button class="deleteBtn">Delete</button>
            </div>
        `;

        card.querySelector(".openBtn").onclick = () => {
            localStorage.setItem("currentSubject", subject.name);
            window.location.href = "chapters.html";
        };

        card.querySelector(".deleteBtn").onclick = () => {
            if (confirm(`Delete ${subject.name}?`)) {
                subjects.splice(index, 1);
                saveSubjects();
                renderSubjects();
            }
        };

        list.appendChild(card);
    });
}

addBtn.onclick = () => {

    const name = input.value.trim();

    if (name === "") {
        alert("Enter Subject Name");
        return;
    }

    if (subjects.find(s => s.name.toLowerCase() === name.toLowerCase())) {
        alert("Subject already exists!");
        return;
    }

    subjects.push({
        name: name,
        chapters: []
    });

    input.value = "";

    saveSubjects();
    renderSubjects();
};

document.getElementById("backBtn").onclick = () => {
    window.location.href = "dashboard.html";
};

renderSubjects();
