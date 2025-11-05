function convertKmToMiles() {
  const kmInput = document.getElementById("num1").value;
  const result = document.getElementById("result");

  const miles = kmInput * 0.621371;
  result.style.color = "green";
  result.textContent = `${kmInput} km = ${miles.toFixed(2)} miles`;
}

document
  .getElementById("convertBtn")
  .addEventListener("click", convertKmToMiles);
