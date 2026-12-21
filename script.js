const convertButton = document.querySelector(".convert-button");
const convertedselect = document.querySelector(".currency-select-label");

function convertedValue() {
  const inputButtonValue = document.querySelector(".input-button").value;
  const currencySelectLabelBr = document.querySelector(".currency-select-label-br");
  const currencySelectLabel = document.querySelector(".resultado-conversao");

  const dolarToday = 5.66;
  const libraToday = 7.25;
  const bitcoinToday = 265804.0;
  const euroToday = 6.06;

  if (convertedselect.value == "dolar") {
    currencySelectLabel.innerHTML = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(inputButtonValue / dolarToday);
  }

  if (convertedselect.value == "libras") {
    currencySelectLabel.innerHTML = new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
    }).format(inputButtonValue / libraToday);
  }

  if (convertedselect.value == "euro") {
    currencySelectLabel.innerHTML = new Intl.NumberFormat("es-Es", {
      style: "currency",
      currency: "EUR",
    }).format(inputButtonValue / euroToday);
  }

  if (convertedselect.value == "bitcoin") {
    currencySelectLabel.innerHTML = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BTC",
      maximumFractionDigits: 8,
    }).format(inputButtonValue / bitcoinToday);
  }
}
convertButton.addEventListener("click", convertedValue);
