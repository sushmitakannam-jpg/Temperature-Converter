function convertTemp() {
  let temp = document.getElementById("tempInput").value;
  let unit = document.getElementById("unit").value;
  let result = document.getElementById("result");

  if (temp === "") {
    result.innerText = "Please enter a temperature!";
    return;
  }

  if (unit === "celsius") {
    let fahrenheit = (temp * 9) / 5 + 32;
    result.innerText = `${fahrenheit.toFixed(2)} °F`;
  } else {
    let celsius = ((temp - 32) * 5) / 9;
    result.innerText = `${celsius.toFixed(2)} °C`;
  }
}
