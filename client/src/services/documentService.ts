import apiClient from "./apiClient";

/** Upload a document (PDF/DOCX/TXT). Expects formData with key 'file'. */
export const uploadDocument = async (formData: FormData) => {
  const { data } = await apiClient.post("/documents/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

/** List all documents */
export const getDocuments = async () => {
  const { data } = await apiClient.get("/documents");
  return data;
};

/** Get chunks for a document by id */
export const getChunksByDocument = async (documentId: string) => {
  const { data } = await apiClient.get(`/chunks/by-document/${documentId}`);
  return data;
};
