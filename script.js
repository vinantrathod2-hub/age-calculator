const birthYearInput = document.getElementById("birthYear");
const calculateBtn = document.getElementById("calculateBtn");
const resultContainer = document.getElementById("resultContainer");

const currentYear = new Date().getFullYear();
birthYearInput.max = currentYear;

function displayMessage(message, type) {
  resultContainer.innerHTML = "";

  const resultParagraph = document.createElement("p");
  resultParagraph.textContent = message;
  resultParagraph.className = `result ${type}`;

  resultContainer.appendChild(resultParagraph);
}

function calculateAge() {
  const rawValue = birthYearInput.value.trim();

  if (rawValue === "") {
    displayMessage("Please enter your birth year.", "error");
    birthYearInput.focus();
    return;
  }

  const birthYear = Number(rawValue);

  if (!Number.isInteger(birthYear)) {
    displayMessage("Please enter a valid whole year (e.g. 2000).", "error");
    birthYearInput.focus();
    return;
  }

  if (birthYear > currentYear) {
    displayMessage(`Birth year cannot be in the future (after ${currentYear}).`, "error");
    birthYearInput.focus();
    return;
  }

  if (birthYear < 1900) {
    displayMessage("Please enter a birth year of 1900 or later.", "error");
    birthYearInput.focus();
    return;
  }

  const age = currentYear - birthYear;
  const yearWord = age === 1 ? "year" : "years";
  displayMessage(`You are ${age} ${yearWord} old.`, "success");
}

calculateBtn.addEventListener("click", calculateAge);

birthYearInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    calculateAge();
  }
});
