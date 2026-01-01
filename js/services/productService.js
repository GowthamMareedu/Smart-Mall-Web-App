import { db } from "../firebase.js";
import { collection, getDocs } from "firebase/firestore";

const productRef = collection(db, "products");

export async function fetchProducts() {
  console.log("Fetching products...");
  const snap = await getDocs(productRef);
  return snap.docs.map(d => d.data());
}

export function compareProducts(p1, p2) {
  console.log("Comparing products:", p1, p2);
  return `Compare → ${p1.productName} vs ${p2.productName} | Cost: ${p1.cost} vs ${p2.cost}`;
}
