
let themeBtn = document.getElementById("theme-btn");
let body = document.body;

themeBtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
});

let hoverBox = document.getElementById("hover-box");
hoverBox.addEventListener("mouseenter", () => {
    hoverBox.classList.add("highlight");
});


hoverBox.addEventListener("mouseleave", () => {
    hoverBox.classList.remove("highlight");
});

let swapBtn = document.getElementById("swap-btn");
let profilePic = document.getElementById("profile-pic");

swapBtn.addEventListener("click", () => {
    profilePic.src = "https://tse4.mm.bing.net/th/id/OIP.z4qV-8lrSXh9wR3bnVNSFwHaLF?pid=Api";
    profilePic.alt = "New profile Image";
});

let disableBtn = document.getElementById("disable-btn");

disableBtn.addEventListener("click", () => {
    disableBtn.disabled = true;
});

let itemList = document.getElementById("item-list");
let itemBtn = document.getElementById("add-item-btn");

//itemBtn.addEventListener("click", () => {
//     let newItem = document.createElement("li");
//     newItem.textContent = "New dynamically added item";
//     itemList.appendChild(newItem);
// });

itemBtn.addEventListener("click", () =>{
   let newItem = document.createElement("li");newItem.textContent= "uma rani";
    itemList.appendChild(newItem);
});