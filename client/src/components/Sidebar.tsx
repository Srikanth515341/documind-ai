import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-gray-100 p-4 border-r h-full">
      <ul className="space-y-4">
        <li>
          <Link to="/dashboard" className="block hover:underline">
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/upload" className="block hover:underline">
            Upload Document
          </Link>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
