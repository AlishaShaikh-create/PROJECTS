let amount = document.querySelector("#amount");
let from_curr = document.querySelector("#from-country");
let to_curr = document.querySelector("#to-country");
let btn = document.querySelector("#convert");
let result = document.querySelector("#result");

async function Convert(e) {
  e.preventDefault();

  let data = amount.value.trim();
  let from_data = from_curr.value;
  let to_data = to_curr.value;

  // Check if everything is missing
  if (data === "" && (from_data === "" || to_data === "")) {
    result.innerText = "Please enter the amount and select both currencies.";
    return;
  }

  // Check amount
  if (data === "") {
    result.innerText = "Please enter an amount.";
    return;
  }

  // Check if amount is valid
  if (Number(data) <= 0) {
    result.innerText = "Amount must be greater than 0.";
    return;
  }

  // Check currencies
  if (from_data === "" || to_data === "") {
    result.innerText = "Please select both currencies.";
    return;
  }

  // Check if both currencies are the same
  if (from_data === to_data) {
    result.innerText = "Please select two different currencies.";
    return;
  }

  // Validation passed
  result.innerText = "";
  console.log("Validation successful!");


  // API call will go here
  let URL = `https://open.er-api.com/v6/latest/${from_data}`;
  let response = await fetch(URL);
 
// Convert response to JavaScript object
let amount_convert = await response.json();

// Get the exchange rate
let rate = amount_convert.rates[to_data];

// Convert the entered amount to a number
let amountValue = Number(data);

// Calculate the converted amount
let convertedAmount = amountValue * rate;

// Display the result
result.innerText = `${amountValue} ${from_data} = ${convertedAmount.toFixed(2)} ${to_data}`;

}
btn.addEventListener("click", Convert);
