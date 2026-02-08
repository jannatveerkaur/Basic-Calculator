const display = document.getElementById("display");
let input = "";
let history = JSON.parse(localStorage.getItem("history") || "[]");

function updateHistoryPanel() {
    const historyList = document.getElementById("history-list");
    historyList.innerHTML = "";
    if (history.length === 0) {
        historyList.innerHTML = "<li>No history yet</li>";
    } else {
        history.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            historyList.appendChild(li);
        });
    }
}

function show(val) {
    display.value = val;
}

function press(val) {
    if (!isNaN(val) || val === ".") input += val;
    else if ("+-*/".includes(val)) input += val;
    else if (val === "=") {
        try {
            let result = eval(input);
            history.push(`${input} = ${result}`);
            localStorage.setItem("history", JSON.stringify(history));
            input = result.toString();
        } catch {
            input = "Error";
        }
    } else if (val === "C") {
        show("Cleared!");
        input = "";
        return setTimeout(() => show(""), 1000);
    } else if (val === "←") input = input.slice(0, -1);
    show(input);
}

// Button clicks
document.querySelectorAll("button[data-value]").forEach(btn => {
    btn.onclick = () => {
        btn.classList.add("clicked");
        setTimeout(() => btn.classList.remove("clicked"), 100);
        press(btn.dataset.value);
    };
});

// Keyboard input
document.onkeydown = e => {
    let keys = { "Enter": "=", "Backspace": "←", "Escape": "C" };
    let val = keys[e.key] || e.key;
    if (!isNaN(val) || "+-*/.=C←".includes(val)) press(val);
};

// Open history
document.getElementById("history-btn").onclick = () => {
    updateHistoryPanel();
    document.getElementById("history-panel").classList.remove("hidden");
};

// Close history
document.getElementById("close-history").onclick = () => {
    document.getElementById("history-panel").classList.add("hidden");
};

// Clear history
document.getElementById("clear-history").onclick = () => {
    history = [];
    localStorage.removeItem("history");
    updateHistoryPanel();
};
