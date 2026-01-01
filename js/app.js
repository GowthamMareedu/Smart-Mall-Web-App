import { createShop, fetchShops } from "./services/shopService.js";
import { addOffer, fetchOffers } from "./services/offerService.js";
import { fetchProducts, compareProducts } from "./services/productService.js";
import { placeOrder } from "./services/orderService.js";
import { auth } from "./firebase.js";

// Logout → redirect to index, not login page
window.logout = () => {
  console.log("Admin logout action triggered");
  auth.signOut()
    .then(() => {
      console.log("Logout successful");
      window.location.href = "index.html";
    })
    .catch(err => console.log("Logout error:", err.message));
};

// Create Shop → wrap input values properly and pass Firestore object
window.createShop = async () => {
  const name = document.getElementById("shopName").value.trim();
  const loc = document.getElementById("shopLoc").value.trim();
  const floor = document.getElementById("shopFloor").value.trim();

  if (!name || !loc || !floor) {
    console.log("Create shop failed: Missing fields");
    document.getElementById("adminLog").innerText = "Please fill all shop fields!";
    return;
  }

  console.log("Create Shop attempt:", name, loc, floor);

  try {
    await createShop({ shopName: name, location: loc, floor: floor });
    console.log("Create shop success:", name);
    document.getElementById("adminLog").innerText = "Shop Created Successfully!";
  } catch (err) {
    console.log("Create shop error:", err.message);
  }
};

// Add Offer → same fix, pass values safely
window.addOffer = async () => {
  const shop = document.getElementById("offerShop").value.trim();
  const text = document.getElementById("offerText").value.trim();

  if (!shop || !text) {
    console.log("Add offer failed: Missing fields");
    document.getElementById("adminLog").innerText = "Please fill all offer fields!";
    return;
  }

  console.log("Add Offer attempt:", shop, text);

  try {
    await addOffer({ offerShop: shop, offerText: text });
    console.log("Offer added successfully for:", shop);
    document.getElementById("adminLog").innerText = "Offer Added Successfully!";
  } catch (err) {
    console.log("Offer add error:", err.message);
  }
};

// Home page product showcase loader (no verification here)
window.loadHomeProducts = async () => {
  try {
    const products = await fetchProducts();
    document.getElementById("productList").innerHTML = products.map(p => `
        <div class="icon-card">
          <div class="icon">🛍</div>
          <p>${p.productName}</p>
        </div>
      `).join("");

    console.log("Products rendered on Home page");
  } catch (err) {
    console.log("Fetch products error:", err.message);
  }
};

// Admin dashboard loader → fetch shops and offers for display & testing
window.loadAdminData = async () => {
  try {
    const shops = await fetchShops();
    document.getElementById("adminLog").innerHTML = shops.map(s => `
        <div class="icon-card">
          <div class="icon">🏬</div>
          <p>${s.shopName}</p>
        </div>
      `).join("");

    console.log("Admin shops rendered");

  } catch (err) {
    console.log("Fetch shops error:", err.message);
  }
};

// Initialize Home products on page load
window.onload = () => {
  loadHomeProducts();
};
