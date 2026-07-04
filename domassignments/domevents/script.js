// Task 1: Form Handling & Event Objects
// a) Select the form and the display span
const form = document.getElementById("user-form");
const displayName = document.getElementById("display-name");

// b) Add submit event listener
form.addEventListener("submit", function (e) {
  // c) Prevent page reload
  e.preventDefault();

  // d) Get the input value
  const username = document.getElementById("username-input").value;

  // e) Update the span text
  displayName.textContent = username;
});
// Task 2: Removing Elements (.remove())
// a) Select all delete buttons
const deleteButtons = document.querySelectorAll(".delete-btn");

// b) Loop through buttons and add click event listener
deleteButtons.forEach((button) => {
  button.addEventListener("click", function (e) {
    // c) Remove the parent <li>
    e.target.parentElement.remove();
  });
});
// Task 3: DOM Traversal
// a) Select the container and log number of children
const containerBox = document.getElementById("container-box");
console.log(containerBox.children.length);

// b) Select the button
const colorParentBtn = document.getElementById("color-parent-btn");

// c) Change the parent element's background color
colorParentBtn.addEventListener("click", function (e) {
  e.target.parentElement.style.backgroundColor = "lightblue";
});