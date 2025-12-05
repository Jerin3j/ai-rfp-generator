import { useState } from "react";

export function Vendors({ vendors, setVendors }: any) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function add() {
    if (!name.trim() || !email.trim()) return;
    setVendors((s: any) => [{ id: Date.now(), name, email }, ...s]);
    setName("");
    setEmail("");
  }

  function remove(id: number) {
    setVendors((s: any) => s.filter((v: any) => v.id !== id));
  }

  return (
    <div className="p-6 font-outfit">
      <h2 className="text-3xl font-bold text-[#2E1F1B] mb-6">Vendors</h2>

      {/* Add Vendor Form */}
      <div className="bg-white p-6 rounded-xl shadow-md mb-6 flex flex-col md:flex-row gap-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-[#2E1F1B] focus:outline-none transition bg-gray-100"
          placeholder="Vendor Name"
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-1 focus:ring-[#2E1F1B] focus:outline-none transition bg-gray-100"
          placeholder="Vendor Email"
        />
        <button
          onClick={add}
          className="px-6 py-3 bg-[#2E1F1B] text-white rounded-lg hover:bg-[#3a261f] transition"
        >
          Add Vendor
        </button>
      </div>

      {/* Vendors Table */}
      <div className="bg-white p-6 rounded-xl shadow-md overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-3 px-4 text-left font-medium text-gray-700">Name</th>
              <th className="py-3 px-4 text-left font-medium text-gray-700">Email</th>
              <th className="py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {vendors.length > 0 ? (
              vendors.map((v: any, idx: number) => (
                <tr
                  key={v.id}
                  className={`${
                    idx % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-gray-100 transition`}
                >
                  <td className="py-3 px-4">{v.name}</td>
                  <td className="py-3 px-4">{v.email}</td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => remove(v.id)}
                      className="px-3 py-1 border border-red-400 text-red-500 rounded-lg hover:bg-red-50 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="py-6 text-center text-gray-400">
                  No vendors yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
