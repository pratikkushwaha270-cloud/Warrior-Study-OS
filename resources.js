const progressBox = document.getElementById("resourceProgress");
const subjectSelect = document.getElementById("subjectSelect");
const resourceSelect = document.getElementById("resourceSelect");
const lockBtn = document.getElementById("lockBtn");
const statusText = document.getElementById("statusText");

// Back Button
document.getElementById("backBtn").onclick = function () {
    window.location.href = "dashboard.html";
};

// Load Subjects
let subjects = JSON.parse(localStorage.getItem("subjects")) || [];

subjects.forEach(subject => {
    let option = document.createElement("option");
    option.value = subject.name;
    option.textContent = subject.name;
    subjectSelect.appendChild(option);
});

// Load Saved Resource
let resourceData =
JSON.parse(localStorage.getItem("resourceLock")) || {};

statusText.innerHTML = "";

for (let sub in resourceData) {
    statusText.innerHTML +=
        "🔒 <b>" + sub + "</b> → " +
        resourceData[sub] + "<br><br>";
}

// Lock Resource
lockBtn.onclick = function(){
showProgress();

alert("Resource Locked Successfully ⚔️");
    const subject = subjectSelect.value;
    const resource = resourceSelect.value;

    if(subject=="" || resource==""){
        alert("Select Subject & Resource");
        return;
    }

    if(resourceData.subject){
        const change = confirm(
            "⚠️ Resource is already locked.\n\nChanging it may reduce your consistency.\n\nDo you want to continue?"
        );

        if(!change) return;
    }

    const oath = confirm(
        "⚔️ Warrior Oath\n\nI will stay loyal to this resource until I complete it.\n\nAccept?"
    );

    if(!oath) return;

    resourceData[subject] = resource;

    localStorage.setItem(
        "resourceLock",
        JSON.stringify(resourceData)
    );

    statusText.innerHTML = "";

for (let sub in resourceData) {
    statusText.innerHTML +=
        "🔒 <b>" + sub + "</b> → " +
        resourceData[sub] + "<br><br>";
}

    alert("Resource Locked Successfully ⚔️");
};
function showProgress() {

    progressBox.innerHTML = "";

    subjects.forEach(subject => {

        if (!resourceData[subject.name]) return;

        const total = subject.chapters.length;

        const completed = subject.chapters.filter(c => c.completed).length;

        const percent =
        total == 0 ? 0 :
        Math.round((completed / total) * 100);

        progressBox.innerHTML += `
<div class="resource-card">

<h3>📘 ${subject.name}</h3>

<p class="resource-name">
📚 ${resourceData[subject.name]}
</p>

<div class="progress-bar">
<div class="progress-fill"
style="width:${percent}%"></div>
</div>

<p class="progress-text">
${completed} / ${total} Chapters Completed
</p>

<p class="percent">${percent}% Complete</p>

</div>
`;
    });

}

showProgress();