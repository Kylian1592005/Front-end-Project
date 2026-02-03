// Shopping Cart Functionality
let cart = JSON.parse(localStorage.getItem("bean-boutique-cart") || "[]");

function loadCart() {
  const cartItems = document.getElementById("cartItems");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartFull = document.getElementById("cartFull");

  if (!cartItems || !cartEmpty || !cartFull) {
    return;
  }

  cart = JSON.parse(localStorage.getItem("bean-boutique-cart") || "[]");

  if (cart.length === 0) {
    cartEmpty.style.display = "block";
    cartFull.style.display = "none";
    return;
  }

  cartEmpty.style.display = "none";
  cartFull.style.display = "block";

  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    const quantity = item.quantity || 1;
    // Extract price value for calculation
    const priceValue = parseFloat(item.price.replace("$", "").replace(",", ""));
    const itemTotal = (priceValue * quantity).toFixed(2);

    const itemElement = document.createElement("div");
    itemElement.className = "cart-item";
    itemElement.innerHTML = `
            <div class="col-product">${item.name}</div>
            <div class="col-price">${item.price}</div>
            <div class="col-quantity"><input type="number" min="1" value="${quantity}" onchange="updateQuantity(${index}, this.value)"></div>
            <div class="col-total">$${itemTotal}</div>
            <div class="col-remove"><button class="btn-remove" onclick="removeFromCart(${index})">Remove</button></div>
        `;
    cartItems.appendChild(itemElement);
  });

  updateCartTotals();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("bean-boutique-cart", JSON.stringify(cart));
  loadCart();
  if (typeof updateCartBadge === "function") updateCartBadge();
}

function addToCart(name, price) {
  const existingItem = cart.find(
    (item) => item.name === name && item.price === price
  );

  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }

  localStorage.setItem("bean-boutique-cart", JSON.stringify(cart));
  loadCart();
  if (typeof updateCartBadge === "function") updateCartBadge();
}

function updateQuantity(index, newQuantity) {
  const qty = parseInt(newQuantity);

  if (qty <= 0) {
    removeFromCart(index);
  } else {
    cart[index].quantity = qty;
    localStorage.setItem("bean-boutique-cart", JSON.stringify(cart));
    loadCart();
    if (typeof updateCartBadge === "function") updateCartBadge();
  }
}

function updateCartTotals() {
  // Calculate subtotal based on price and quantity
  let subtotal = 0;
  cart.forEach((item) => {
    const priceValue = parseFloat(item.price.replace("$", "").replace(",", ""));
    const quantity = item.quantity || 1;
    subtotal += priceValue * quantity;
  });

  const tax = (subtotal * 0.08).toFixed(2);
  const total = (subtotal + parseFloat(tax)).toFixed(2);

  const subtotalEl = document.getElementById("subtotal");
  const taxEl = document.getElementById("tax");
  const totalEl = document.getElementById("total");

  if (subtotalEl) subtotalEl.textContent = "$" + subtotal.toFixed(2);
  if (taxEl) taxEl.textContent = "$" + tax;
  if (totalEl) totalEl.textContent = "$" + total;
}

function applyPromo() {
  const promoInput = document.getElementById("promoInput");
  if (promoInput) {
    const promo = promoInput.value;
    alert('Promo code "' + promo + '" applied! (This is a demo)');
  }
}

function proceedToCheckout() {
  let totalQty = 0;
  cart.forEach((item) => {
    totalQty += item.quantity || 1;
  });
  alert(
    "Proceeding to checkout with " +
      totalQty +
      " items. (Demo - payment processing would occur here)"
  );
}

// Load cart on page load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", loadCart);
} else {
  loadCart();
}
