// utils/claimsExporter.js
import Papa from "papaparse";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";

export function exportClaimsCSV(claims) {
  const csv = Papa.unparse(claims);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "claims.csv";
  link.click();
}

export function exportClaimsExcel(claims) {
  const worksheet = XLSX.utils.json_to_sheet(claims);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Claims");
  XLSX.writeFile(workbook, "claims.xlsx");
}

export function exportClaimsPDF(claims) {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text("Claims Report", 20, 20);

  doc.setFontSize(12);
  claims.forEach((c, i) => {
    doc.text(`- Claim ${i + 1}: ${JSON.stringify(c)}`, 20, 40 + i * 10);
  });

  doc.save("claims.pdf");
}