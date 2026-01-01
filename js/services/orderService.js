import { db } from "../firebase.js";
import { collection, addDoc } from "firebase/firestore";

const orderRef = collection(db, "orders");

export async function placeOrder(data) {
  console.log("Placing order:", data);
  await addDoc(orderRef, data);
  console.log("Order placed!");
}
