document.getElementById("backBtn").onclick = function () {
    window.location.href = "dashboard.html";
};

document.getElementById("aboutBtn").onclick = function () {

    alert(
`⚔ Warrior Study OS

Version : 1.0

Developer : Pratik Kushwaha

Build Discipline.
Achieve Your Dream.`
    );

};

document.getElementById("resetBtn").onclick = function(){

    let ok = confirm(
"⚠ Delete ALL saved data?\nThis cannot be undone."
    );

    if(ok){

        localStorage.clear();

        alert("✅ All Data Deleted");

        window.location.href="index.html";

    }

};