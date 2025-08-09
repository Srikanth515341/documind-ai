import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate";

interface DocumentCardProps {
  id: string;
  filename: string;
  createdAt: string;
}

const DocumentCard = ({ id, filename, createdAt }: DocumentCardProps) => {
  return (
    <div className="border rounded-md shadow-sm p-4 hover:shadow-lg transition">
      <h3 className="font-semibold">{filename}</h3>
      <p className="text-sm text-gray-500">{formatDate(createdAt)}</p>
      <Link
        to={`/documents/${id}`}
        className="text-blue-500 hover:underline mt-2 block"
      >
        View Details
      </Link>
    </div>
  );
};

export default DocumentCard;
