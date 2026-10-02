const button = document.getElementById("button");
const title = document.getElementById("hello");

const displayName = "Kevin";

const colors = ["red", "blue", "green", "purple", "orange"];

function clickButton() {
  if (title.style.display === "none") {
    title.style.display = "block";

    const randomIndex = Math.floor(Math.random() * colors.length);
    const randomColor = colors[randomIndex];

    title.style.color = randomColor;
    title.textContent = `Hi ${displayName}!`;
  } else {
    title.style.display = "none";
  }
}

button.addEventListener("click", clickButton);
