let cartQuantity = 0; //global variable

const addCart = document.getElementById("add-cart");
addCart.addEventListener("click", function () {
  cartQuantity = 1;
  console.log(`cart quantity: ${cartQuantity}`);
});
