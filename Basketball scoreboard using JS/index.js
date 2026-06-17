let homeScore = 0;
let guestScore = 0;

function addPoints(side, value) {
  if (side === "home") {
    homeScore += value;
    document.getElementById("home-score").textContent = homeScore;
  } else {
    guestScore += value;
    document.getElementById("guest-score").textContent = guestScore;
  }
}