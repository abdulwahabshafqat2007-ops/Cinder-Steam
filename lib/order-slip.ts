import jsPDF from "jspdf";
import { formatPrice } from "./utils";
import type { CartItem } from "./cart-context";

type OrderSlipData = {
  orderId: string;
  name: string;
  items: CartItem[];
  total: number;
};

export function generateOrderSlip({ orderId, name, items, total }: OrderSlipData) {
  const doc = new jsPDF({ unit: "pt", format: [300, 500] });
  const left = 24;
  let y = 40;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Cinder & Steam", left, y);
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("418 Elm Street, Riverside, CA 92501", left, y);
  y += 12;
  doc.text("(951) 555-0148", left, y);
  y += 24;

  doc.setDrawColor(200);
  doc.line(left, y, 276, y);
  y += 20;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(`Order #${orderId}`, left, y);
  y += 16;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Name: ${name}`, left, y);
  y += 14;
  doc.text(`Placed: ${new Date().toLocaleString()}`, left, y);
  y += 24;

  doc.setDrawColor(200);
  doc.line(left, y, 276, y);
  y += 18;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Item", left, y);
  doc.text("Qty", 180, y);
  doc.text("Price", 230, y);
  y += 14;

  doc.setFont("helvetica", "normal");
  items.forEach((item) => {
    doc.text(item.name, left, y, { maxWidth: 140 });
    doc.text(String(item.quantity), 180, y);
    doc.text(formatPrice(item.price * item.quantity), 230, y);
    y += 16;
  });

  y += 8;
  doc.line(left, y, 276, y);
  y += 20;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Total", left, y);
  doc.text(formatPrice(total), 230, y);
  y += 30;

  doc.setFont("helvetica", "italic");
  doc.setFontSize(9);
  doc.text("Pay in store at pickup.", left, y);
  y += 14;
  doc.text("Show this slip at the counter.", left, y);

  doc.save(`cinder-and-steam-order-${orderId}.pdf`);
}