// Interactive Quiz
function checkAnswer(answer) {
  const result = document.getElementById("quiz-result");
  if (answer === "Paris") {
    result.textContent = "✅ Correct! Paris is the capital of France.";
    result.style.color = "green";
  } else {
    result.textContent = "❌ Incorrect. Try again!";
    result.style.color = "red";
  }
}

// Fetch Data from an API
document.getElementById("joke-btn").addEventListener("click", () => {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(response => response.json())
    .then(data => {
      document.getElementById("joke").textContent = `${data.setup} - ${data.punchline}`;
    })
    .catch(error => {
      document.getElementById("joke").textContent = "Failed to load joke.";
      console.error(error);
    });
});
