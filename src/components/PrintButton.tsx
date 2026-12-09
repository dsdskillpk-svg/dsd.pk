"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return <button type="button" className="button outline no-print" onClick={() => window.print()}><Printer size={16} /> พิมพ์ / PDF</button>;
}
