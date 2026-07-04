let chatInput = document.getElementById("chat-input");
let chatList = document.getElementById("chat-messages");

chatInput.addEventListener("keydown", (e) => {
    if(e.key === "Enter") {
        let newList = document.createElement("li");
        newList.textContent = chatInput.value;
        chatList.appendChild(newList);
        chatInput.value = "";
    }
});

let btn = document.getElementById("alert-btn");
let alertMsg = document.getElementById("alert-msg");

let startBtn = document.getElementById("start-btn");
let stopBtn = document.getElementById("stop-btn");
let counterdisplay = document.getElementById("counter-display");

let count = 0;
let timerId;

startBtn.addEventListener("click", () => {
    timerId = setInterval(() => {
        count++;
        counterdisplay.textContent = count;
    }, 1000);
});

stopBtn.addEventListener("click", () => {
    clearInterval(timerId);
});

let name = document.getElementById("name-input");
let saveBtn = document.getElementById("save-btn");
let greeting = document.getElementById("greeting-name");

let savedName = localStorage.getItem("savedName");

if (savedName) {
    greeting.textContent = savedName;
}

saveBtn.addEventListener("click", () => {
    let value = name.value;

    localStorage.setItem("savedName", value);
    greeting.textContent = value;
})

let delegationlist = document.getElementById("delegation-list");

delegationlist.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("completed");
    }
});
