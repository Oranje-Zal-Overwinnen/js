const table = document.getElementById("groceries");

const productPrices = document.getElementsByClassName("productPrice");
const productQuantities = document.getElementsByClassName("productQuantity");
const productTotalCosts = document.getElementsByClassName("productTotalCost");
const totalCostElement = document.getElementById("totalCost");

function watchTable() {
  console.log("Aantal producten is gewijzigd");

  let totalPrice = 0;

  for (let i = 0; i < productPrices.length; i++) {
    const price = parseFloat(productPrices[i].innerText);
    const quantity = parseInt(productQuantities[i].value) || 0;

    const subtotal = price * quantity;

    productTotalCosts[i].innerText = subtotal.toFixed(2);

    totalPrice += subtotal;
  }

  totalCostElement.innerText = totalPrice.toFixed(2);
}

table.addEventListener("change", watchTable);
