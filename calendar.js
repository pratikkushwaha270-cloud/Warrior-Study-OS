document.getElementById("backBtn").onclick = function () {
    window.location.href = "dashboard.html";
};

const calendarDays = document.getElementById("calendarDays");
const monthYear = document.getElementById("monthYear");
const dueList = document.getElementById("dueList");

let revisions = JSON.parse(localStorage.getItem("revisions")) || [];

let currentDate = new Date();

function renderCalendar() {

    calendarDays.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYear.innerText = currentDate.toLocaleString("en-US", {
        month: "long",
        year: "numeric"
    });

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    // Empty boxes
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("div");
        empty.className = "empty";
        calendarDays.appendChild(empty);
    }

    const today = new Date().toISOString().split("T")[0];

    for (let day = 1; day <= totalDays; day++) {

        const fullDate =
            `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        const box = document.createElement("div");
        box.className = "day";
        box.innerText = day;

        // Today
        if (fullDate === today) {
            box.classList.add("today");
        }

        // Completed Revision
        if (revisions.some(r => r.completed && r.nextDate === fullDate)) {

            box.classList.add("completed");

        }

        // Due Revision
        else if (revisions.some(r => !r.completed && r.nextDate === fullDate)) {

            box.classList.add("due");

        }

        // Overdue Revision
        else if (revisions.some(r => !r.completed && r.nextDate < today) && fullDate < today) {

            box.style.background = "#d32f2f";
        }

        box.onclick = function () {
            showRevision(fullDate);
        };

        calendarDays.appendChild(box);

    }

}

function showRevision(date) {

    dueList.innerHTML = "";

    const list = revisions.filter(r => r.nextDate === date);

    if (list.length === 0) {

        dueList.innerHTML = "<p>No Revision 📚</p>";
        return;

    }

    list.forEach(r => {

        dueList.innerHTML += `

        <div class="day">

            <b>📘 ${r.subject}</b><br><br>

            📖 ${r.chapter}<br>

            🔄 Revision ${r.revision}/${r.totalRevision}<br><br>

            ${r.completed ? "🟢 Completed" : "🟠 Pending"}

        </div>

        `;

    });

}

document.getElementById("prevMonth").onclick = function () {

    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();

};

document.getElementById("nextMonth").onclick = function () {

    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();

};

renderCalendar();