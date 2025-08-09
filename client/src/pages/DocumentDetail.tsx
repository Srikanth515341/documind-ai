import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getChunksByDocument } from "../services/documentService";
import Loader from "../components/Loader";

interface Chunk {
  id: string;
  content: string;
  createdAt: string;
}

export default function DocumentDetail() {
  const { id } = useParams<{ id: string }>();
  const [chunks, setChunks] = useState<Chunk[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const res = await getChunksByDocument(id);
        setChunks(res);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <Loader />;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-3">Document: {id}</h1>
      {chunks.length === 0 ? (
        <p className="text-gray-500">No chunks found.</p>
      ) : (
        <div className="border rounded-md">
          {chunks.map((c) => (
            <div key={c.id} className="p-3 border-b">
              {c.content}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
