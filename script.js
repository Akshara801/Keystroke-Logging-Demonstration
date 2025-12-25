let logs = [];

function enableDemo() {
    const consent = document.getElementById("consentCheck").checked;
    if (!consent) {
        alert("Please provide consent to continue.");
        return;
    }
    document.getElementById("consentBox").style.display = "none";
    document.getElementById("demoBox").classList.remove("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("demoInput");
    input.addEventListener("keydown", (event) => {
        logs.push(event.key);
        document.getElementById("logBox").innerText = logs.join(" ");
    });
});

function clearLogs() {
    logs = [];
    document.getElementById("logBox").innerText = "";
}
