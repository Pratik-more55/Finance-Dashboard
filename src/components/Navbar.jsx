import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const { role, setRole, setSearch } = useContext(AppContext);

  return (
    <div className="flex justify-between items-center p-4 bg-gray-900 text-white">
      <h1 className="text-xl font-bold">Finance Dashboard</h1>

      <div className="flex gap-3">
        <input
          placeholder="Search..."
          className="px-2 py-1 rounded text-black"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="text-black px-2 py-1 rounded"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    </div>
  );
};

export default Navbar;