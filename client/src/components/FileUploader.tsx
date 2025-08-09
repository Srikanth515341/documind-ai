import { useState } from "react";
import { useUpload } from "../hooks/useUpload";

const FileUploader = () => {
  const [file, setFile] = useState<File | null>(null);
  const { uploading, upload } = useUpload();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    await upload(formData);
    setFile(null);
  };

  return (
    <form onSubmit={handleSubmit} className="border p-4 rounded-md">
      <input
        type="file"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="mb-2"
      />
      <button
        type="submit"
        disabled={uploading}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        {uploading ? "Uploading..." : "Upload"}
      </button>
    </form>
  );
};

export default FileUploader;
