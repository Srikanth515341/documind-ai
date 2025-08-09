import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDocuments, uploadDocument } from "../services/documentService";

interface Doc {
  id: string;
  filename: string;
  createdAt: string;
}

export default function Dashboard() {
  const [docs, setDocs] = useState<Doc[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await getDocuments();
      setDocs(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    await uploadDocument(form);
    setFile(null);
    await load();
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Your Documents</h1>

      <form onSubmit={onUpload} className="border rounded-md p-3 mb-4">
        <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        <button className="bg-blue-500 text-white px-3 py-2 rounded ml-2" type="submit">
          Upload
        </button>
      </form>

      {loading ? (
        <p>Loading…</p>
      ) : (
        <ul className="space-y-2">
          {docs.map((d) => (
            <li key={d.id} className="border rounded-md p-3">
              <div className="font-semibold">{d.filename}</div>
              <Link className="text-blue-500 hover:underline" to={`/documents/${d.id}`}>
                View chunks
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
