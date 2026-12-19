const excuses = [
  "My cat ate my internet.",
  "My keyboard is on strike.",
  "I was debugging my coffee.",
  "My Wi-Fi was emotionally unavailable.",
  "My CI/CD pipeline ate my homework.",
  "My deployment pipeline needed emotional support.",
  "I was busy refactoring my excuses.",
  "My code was too busy being elegant to run.",
  "I was stuck in an infinite loop of procrastination.",
  "My computer needed a nap.",
  "I was optimizing my excuses for performance.",
  "My code was too busy being self-aware.",
  "I was debugging my excuses instead of my code.",
  "My code was too busy being philosophical.",
  "I was busy writing unit tests for my excuses.",
  "My code was too busy being poetic.",
  "I was debugging my excuses in a parallel universe.",
];

function getExcuse(index) {
  return excuses[index + 1] || "No excuse found!";
}

function generateExcuse() {
  const index = Math.floor(Math.random() * excuses.length);
  document.getElementById("excuse").innerText = getExcuse(index);
}

if (typeof module !== "undefined") {
  module.exports = { getExcuse };
}
