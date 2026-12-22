const convertButton = document.querySelector(".convert-button") //conecta ao html
const currencySelect  = document.querySelector(".currency-select-label-currency")



function convertValue(){             //da função pro botao
const inputButtonValue = document.querySelector(".input-button").value //conecta ao html
const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
const currencyValueConverted = document.querySelector(".currency-value-converted")


const dolarToday = 5.66
const euroToday = 6.66
const libraToday = 7.06
const bitcoinToday = 265804.29

currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR",{
    style: "currency",
    currency: "BRL"
}).format(inputButtonValue)


if(currencySelect.value == "dolar"){
    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency:"USD"
    }).format(inputButtonValue / dolarToday)}

if(currencySelect.value == "euro"){
    currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency:"EUR"
 } ).format(inputButtonValue / euroToday)}

if(currencySelect.value == "libra"){
    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency:"GBP"
}).format(inputButtonValue / libraToday)}

if(currencySelect.value == "bitcoin"){
    currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "BTC"
    }).format(inputButtonValue / bitcoinToday)}
}

function changeSelect(){
    //const nameconvertedCurrency = document.querySelector(".name-converted-currency")
    const nameConverted = document.querySelector(".name-converted-currency-dolar")
const convertedImg = document.querySelector(".img-converted")
   
if (currencySelect.value == "dolar"){
        nameConverted.innerHTML = "Dólar Americano"
        convertedImg.src = "./assets/dolar.png"
    }

if (currencySelect.value == "euro"){
        nameConverted.innerHTML = "Euro"
    convertedImg.src = "./assets/euro.png"}

        if (currencySelect.value == "libra"){
        nameConverted.innerHTML = "Libra"
    convertedImg.src = "./assets/libra.png"}

        if (currencySelect.value == "bitcoin"){
        nameConverted.innerHTML = "Bitcoin"
    convertedImg.src = "./assets/bitcoin 1 (1).png"}


    convertValue()
}






currencySelect.addEventListener("change", changeSelect)
convertButton.addEventListener("click", convertValue ) //faz o evento, nesse caso pucha o botao e da a funç()