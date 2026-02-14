// JavaScript Document

function load(key, fallback) {
  try {
    var value = localStorage.getItem(key);
    if (value === null) {
      return fallback;
    }
    return JSON.parse(value);
  } catch (e) {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

var inventory = [
  { id: "gpu2060", name: "RTX 2060 8GB", price: 160, stock: 1, type: "part" },
  { id: "psu600", name: "600W PSU", price: 40, stock: 0, type: "part" },
  { id: "miniBuild", name: "Mini Build (i5/16GB/1TB)", price: 499.99, stock: 2, type: "build" }
];

function getItem(id) {
  for (var i = 0; i < inventory.length; i++) {
    if (inventory[i].id === id) {
      return inventory[i];
    }
  }
  return null;
}

function login(email, password) {
  var ok = email.length > 3 && password.length > 3;

  if (!ok) {
    return false;
  }

  save("isLoggedIn", true);
  save("user", { email: email });

  return true;
}

function logout() {
  save("isLoggedIn", false);
  save("user", null);
}

function getCart() {
  return load("cart", []);
}

function addToCart(id) {
  var item = getItem(id);

  if (!item) {
    return { ok: false, msg: "Item not found." };
  }

  if (item.stock <= 0) {
    return { ok: false, msg: "Item is out of stock." };
  }

  var cart = getCart();

  cart.push({
    id: item.id,
    name: item.name,
    price: item.price
  });

  save("cart", cart);

  return { ok: true, msg: "Added to cart!" };
}

function removeFromCart(index) {
  var cart = getCart();
  cart.splice(index, 1);
  save("cart", cart);
}

function clearCart() {
  save("cart", []);
}

function placeOrder(discountCode) {
  var cart = getCart();

  if (cart.length === 0) {
    return { ok: false, msg: "Cart is empty." };
  }

  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    total += cart[i].price;
  }

  if (discountCode && discountCode.toUpperCase() === "SAVE10") {
    total = total * 0.9;
  }

  var orderNumber = "ORD-" + Math.floor(100000 + Math.random() * 900000);

  var order = {
    orderNumber: orderNumber,
    date: new Date().toISOString(),
    items: cart,
    total: Number(total.toFixed(2)),
    user: load("user", null),
    isLoggedIn: load("isLoggedIn", false)
  };

  save("lastOrder", order);
  clearCart();

  return { ok: true, orderNumber: orderNumber };
}
