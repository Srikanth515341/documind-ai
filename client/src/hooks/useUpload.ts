import { useState } from "react";
import { uploadDocument } from "../services/documentService";

export const useUpload = () => {
  const [uploading, setUploading] = useState(false);

  const upload = async (formData: FormData) => {
    setUploading(true);
    try {
      return await uploadDocument(formData);
    } finally {
      setUploading(false);
    }
  };

  return { uploading, upload };
};
