import { onCall, HttpsError } from "firebase-functions/v2/https";
import { initializeApp } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

initializeApp();

const db = getFirestore();

export const createCodOrder = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Login required to place order.");
  }

  const { customerName, phone, address, items, totalAmount } = request.data as {
    customerName: string;
    phone: string;
    address: string;
    items: Array<{ productId: string; name: string; quantity: number; price: number }>;
    totalAmount: number;
  };

  if (!customerName || !phone || !address || !Array.isArray(items) || items.length === 0 || !totalAmount) {
    throw new HttpsError("invalid-argument", "Invalid order payload.");
  }

  const doc = await db.collection("orders").add({
    userId: request.auth.uid,
    customerName,
    phone,
    address,
    items,
    totalAmount,
    paymentType: "COD",
    status: "Pending",
    createdAt: FieldValue.serverTimestamp()
  });

  return { orderId: doc.id, status: "Pending" };
});
