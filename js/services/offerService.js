import { db } from "../firebase.js";
import { collection, addDoc, getDocs, query, where } from "firebase/firestore";

const offerRef = collection(db, "offers");

export async function addOffer(data) {
  console.log("Adding offer:", data.offerText);
  await addDoc(offerRef, data);
  console.log("Offer added!");
}

export async function fetchOffers(shopName) {
  console.log("Fetching offers for:", shopName);
  const q = query(offerRef, where("offerShop", "==", shopName));
  const snap = await getDocs(q);
  return snap.docs.map(d => d.data());
}
