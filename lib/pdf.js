import { PDFDocument, StandardFonts } from "pdf-lib";

export async function htmlToPdf(html) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]); // A4 size
  const { width } = page.getSize();

  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontSize = 10;

  // Convert HTML to plain text (simple approach for Option A)
  const text = html
    .replace(/<[^>]+>/g, "") // remove HTML tags
    .replace(/\s+/g, " ")
    .trim();

  const maxWidth = width - 80;
  const lines = [];
  let line = "";

  text.split(" ").forEach((word) => {
    const testLine = line + word + " ";
    const testWidth = font.widthOfTextAtSize(testLine, fontSize);

    if (testWidth > maxWidth) {
      lines.push(line);
      line = word + " ";
    } else {
      line = testLine;
    }
  });

  lines.push(line);

  let y = 800;
  lines.forEach((l) => {
    page.drawText(l, {
      x: 40,
      y,
      size: fontSize,
      font,
    });
    y -= 14;
  });

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}