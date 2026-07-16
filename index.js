let cartQuantity = 0;

function setupAddCart() {
  const addCart = document.getElementById("add-cart");

  addCart.addEventListener("click", function () {
    cartQuantity = 1;

    addCart.outerHTML = `
            <button id="de-cart">-</button>
            <span id="new-quantity">1</span>
            <button id="in-cart">+</button>
        `;
    document.getElementById("quantity-display").innerHTML = cartQuantity;
    document.getElementById("quantity-display").style.display = "block";
    document.getElementById("quantity-display").style.backgroundColor = "white";
    setupQuantityButtons();
  });
}

function setupQuantityButtons() {
  const deCart = document.getElementById("de-cart");
  const inCart = document.getElementById("in-cart");

  deCart.addEventListener("click", function () {
    cartQuantity = Math.max(0, cartQuantity - 1);

    if (cartQuantity === 0) {
      deCart.outerHTML = "";
      document.getElementById("new-quantity").outerHTML =
        `<button id="add-cart">ADD TO CART</button>`;
      inCart.outerHTML = "";
      document.getElementById("quantity-display").textContent = "";
      document.getElementById("quantity-display").style.display = "none";

      // Attach the click event to the new button
      setupAddCart();
    } else {
      document.getElementById("new-quantity").textContent = cartQuantity;
      document.getElementById("quantity-display").textContent = cartQuantity;
      document.getElementById("quantity-display").style.display = "block";
    }
  });

  inCart.addEventListener("click", function () {
    cartQuantity++;
    document.getElementById("new-quantity").textContent = cartQuantity;
    document.getElementById("quantity-display").textContent = cartQuantity;
    document.getElementById("quantity-display").style.display = "block";
  });
}

// Call it once when the page loads
setupAddCart();
