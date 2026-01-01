import { db } from "../firebase.js";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";

const shopRef = collection(db, "shops");

export async function createShop(data) {
  console.log("Creating shop:", data.shopName);
  await addDoc(shopRef, data);
  console.log("Shop created!");
}

export async function fetchShops() {
  console.log("Fetching shops...");
  const snap = await getDocs(shopRef);
  return snap.docs.map(d => d.data());
}
