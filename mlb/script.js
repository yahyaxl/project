let diamonds = 1000; // starting diamonds
let tokens = 0;      // starting tokens

// update display
function updateDisplay() {
  document.querySelector(".dd h4").innerText = "diamonds : " + diamonds;
  document.querySelectorAll(".dd h4")[1].innerText = "tokens : " + tokens;
}

// Draw 1x
document.getElementById("d1").onclick = function () {
  if (diamonds >= 100) {
    diamonds -= 100;
    tokens += 1;
    updateDisplay();
    alert("You drew 1x and got a token!");
  } else {
    alert("Not enough diamonds!");
  }
};

// Draw 10x
document.getElementById("d2").onclick = function () {
  if (diamonds >= 900) {
    diamonds -= 900;
    tokens += 10;
    updateDisplay();
    alert("You drew 10x and got 10 tokens!");
  } else {
    alert("Not enough diamonds!");
  }
};

// Shop button
document.getElementById("btn1").onclick = function () {
  if (tokens >= 5) {
    tokens -= 5;
    updateDisplay();
    alert("You bought an item with 5 tokens!");
  } else {
    alert("Not enough tokens!");
  }
};

// init display
updateDisplay();