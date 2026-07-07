let cartQuantity = 0; //global variable

const addCart = document.getElementById("add-cart");
addCart.addEventListener("click", function () {
  cartQuantity = 1;
  console.log(`cart quantity: ${cartQuantity}`);
  addCart.outerHTML =
    "<button id='de-cart'>-</button> <span id='new-quantity'>1</span><button id='in-cart'>+</button>";

  const deCart = document.getElementById("de-cart");

  deCart.addEventListener("click", function () {
    cartQuantity = Math.max(0, cartQuantity - 1);
    if (cartQuantity === 0) {
      document.getElementById("new-quantity").innerHTML =
        "<button>Add To Cart</button>";
      deCart.outerHTML = "";
    } else {
      document.getElementById("new-quantity").textContent = cartQuantity;
    }
    console.log(`cart quantity: ${cartQuantity}`);
  });

  const inCart = document.getElementById("in-cart");
  inCart.addEventListener("click", function () {
    cartQuantity++;
    document.getElementById("new-quantity").textContent = cartQuantity;
    if (cartQuantity < 0) {
      inCart.outerHTML = "";
    }

    console.log(`cart quantity: ${cartQuantity}`);
  });
});
