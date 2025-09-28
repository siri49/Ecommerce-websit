// Add to Cart
function addToCart(product, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ product, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(product + " added to cart!");
}

// Show Cart
if (document.getElementById("cartItems")) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartList = document.getElementById("cartItems");
  let total = 0;

  cart.forEach((item, index) => {
    let li = document.createElement("li");
    li.textContent = `${item.product} - ₹${item.price}`;
    cartList.appendChild(li);
    total += item.price;
  });

  document.getElementById("total").textContent = "Total: ₹" + total;
}

// Place Order
function placeOrder(event) {
  event.preventDefault();
  document.getElementById("orderMsg").textContent = "✅ Order placed successfully!";
  localStorage.removeItem("cart");
}

// Login
function login(event) {
  event.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === "admin" && password === "1234") {
    document.getElementById("loginMsg").textContent = "✅ Login Successful!";
  } else {
    document.getElementById("loginMsg").textContent = "❌ Invalid Credentials!";
  }
}
