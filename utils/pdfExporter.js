// utils/pdfExporter.js
import jsPDF from "jspdf";

// Replace with your UUID
const SUPER_ADMIN_ID = "42a13e03-6d08-4ea9-a3f6-df012d08a02a";

export function exportEvidencePackPDF(user, role, claims, auditLogs, systemLogs) {
  const doc = new jsPDF();

  // Title
  doc.setFontSize(18);
  doc.text("Evidence Pack Report", 20, 20);

  // Role / Super Admin override
  if (user?.id === SUPER_ADMIN_ID) {
    doc.setFontSize(14);
    doc.text("Role: Super Admin (Full Access)", 20, 30);
  } else {
    doc.setFontSize(14);
    doc.text(`Role: ${role || "Unknown"}`, 20, 30);
  }

  doc.setFontSize(12);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 20, 40);

  // Claims Section
  doc.setFontSize(14);
  doc.text("Claims:", 20, 55);
  doc.setFontSize(12);
  claims.forEach((c, i) => {
    doc.text(`- Claim ${i + 1}: ${JSON.stringify(c)}`, 25, 65 + i * 10);
  });

  // Investigator / Admin extras
  if (role === "investigator" || user?.id === SUPER_ADMIN_ID) {
    doc.setFontSize(14);
    doc.text("Audit Logs:", 20, 95);
    doc.setFontSize(12);
    auditLogs.forEach((a, i) => {
      doc.text(`- ${a.action} at ${a.timestamp}`, 25, 105 + i * 10);
    });
  }

  if (role === "admin" || user?.id === SUPER_ADMIN_ID) {
    doc.setFontSize(14);
    doc.text("System Logs:", 20, 135);
    doc.setFontSize(12);
    systemLogs.forEach((s, i) => {
      doc.text(`- ${s.event} at ${s.timestamp}`, 25, 145 + i * 10);
    });
  }

  // Save PDF
  doc.save(`evidence-pack-${role || "guest"}.pdf`);
}