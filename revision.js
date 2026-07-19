
const todayList = document.getElementById("todayRevisionList");
const upcomingList = document.getElementById("upcomingRevisionList");
const completedList = document.getElementById("completedRevisionList");

document.getElementById("backBtn").onclick = function () {
    window.location.href = "dashboard.html";
};

let revisions =
JSON.parse(localStorage.getItem("revisions")) || [];

function renderRevisions(){

    todayList.innerHTML = "";
    upcomingList.innerHTML = "";
    completedList.innerHTML = "";

    if(revisions.length === 0){
        todayList.innerHTML = "<p>No Revisions Yet 📚</p>";
        return;
    }

    const today = new Date().toISOString().split("T")[0];

    revisions.forEach((rev,index)=>{

        const card = document.createElement("div");

        card.className = "revision-card";

        card.innerHTML = `
        <h3>📘 ${rev.subject}</h3>

        <p>📖 ${rev.chapter}</p>

        <p>🔄 Revision ${rev.revision} / ${rev.totalRevision}</p>

        <p class="next-date">
📅 Next Revision<br>
<span>${rev.nextDate}</span>
</p>

        <button class="doneBtn">
${rev.lastAction=="done" ? "↩ Undo" : "✔ Mark Revised"}
</button>
        `;

        card.querySelector(".doneBtn").onclick = function(){

    // ===== Undo =====

    if(rev.lastAction=="done"){

        rev.lastAction="";

        if(rev.previousDate){
            rev.nextDate = rev.previousDate;
        }

        if(rev.revision>1){
            rev.revision--;
        }

        rev.completed=false;

    }

    // ===== Mark Revised =====

    else{

        rev.previousDate = rev.nextDate;

        rev.lastAction="done";

        rev.revision++;

        if(rev.revision > rev.totalRevision){

            rev.completed=true;

        }else{

            let next = new Date(rev.nextDate);

            if(rev.revision==2) next.setDate(next.getDate()+3);

            if(rev.revision==3) next.setDate(next.getDate()+7);

            if(rev.revision==4) next.setDate(next.getDate()+15);

            rev.nextDate =
            next.toISOString().split("T")[0];

        }

    }

    localStorage.setItem(
        "revisions",
        JSON.stringify(revisions)
    );

    renderRevisions();

};

        if(rev.completed){

            completedList.appendChild(card);

        }else if(rev.nextDate <= today){

            todayList.appendChild(card);

        }else{

            upcomingList.appendChild(card);

        }

    });

}

renderRevisions();