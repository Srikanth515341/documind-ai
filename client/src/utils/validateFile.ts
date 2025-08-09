export function validateFile(file: File, maxMB = 10) {
  const allowed = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "text/plain"
  ];
  const maxBytes = maxMB * 1024 * 1024;

  if (!allowed.includes(file.type)) {
    return { ok: false, message: "Only PDF, DOCX, or TXT files are allowed." };
  }
  if (file.size > maxBytes) {
    return { ok: false, message: `File must be <= ${maxMB} MB.` };
  }
  return { ok: true };
}
