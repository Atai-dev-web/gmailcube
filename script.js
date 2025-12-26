const gmailInput = document.getElementById("gmail");
const checkBtn = document.getElementById("checkBtn");
const result = document.getElementById("result");

checkBtn.addEventListener("click", () => {
  const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

  if (gmailRegex.test(gmailInput.value)) {
    result.textContent = "Почта валидна ✅";
    result.style.color = "green";
  } else {
    result.textContent = "Невалидная gmail почта ❌";
    result.style.color = "red";
  }
});

const child = document.querySelector(".child");
const moveBtn = document.getElementById("moveBtn");

let position = 0;

function moveBlock() {
  if (position < 350) {
    position++;
    child.style.left = position + "px";
    setTimeout(moveBlock, 5);
  }
}

moveBtn.addEventListener("click", moveBlock);
