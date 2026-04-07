const { DateTime } = luxon;

flatpickr("#birthdate", {
  dateFormat: "d/m/Y",
  maxDate: "today",
  allowInput: true,
});

function calculateAge() {
  const input = document.getElementById("birthdate").value;
  const result = document.getElementById("result");

  result.innerHTML = "";
  result.className = "";

  if (!input) {
    return showError("Please select a date!");
  }

  const birthDate = DateTime.fromFormat(input, "dd/MM/yyyy");

  if (!birthDate.isValid) {
    return showError("Invalid date format!");
  }

  const now = DateTime.now();

  if (birthDate > now) {
    return showError("Date cannot be in the future!");
  }

  const diff = now.diff(birthDate, ["years", "months", "days"]).toObject();

  result.innerHTML = 
    `You are <span>${Math.floor(diff.years)}</span> years, <span>${Math.floor(diff.months)}</span> months, and <span>${Math.floor(diff.days)}</span> days old.`;

  function showError(msg) {
    result.classList.add("error");
    result.innerHTML = msg;
  }
}