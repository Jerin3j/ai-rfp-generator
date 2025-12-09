import { useEffect, useState } from "react";
import Modal from "../components/Modal";
type Vendor = {
  _id?: string;
  name: string;
  email: string;
};
export function Vendors() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [name, setName] = useState(localStorage.getItem("vendor_name") || "");
  const [email, setEmail] = useState(
    localStorage.getItem("vendor_email") || ""
  );
  const [modalOpen, setModalOpen] = useState(false);

  // Save inputs to localStorage
  useEffect(() => {
    localStorage.setItem("vendor_name", name);
    localStorage.setItem("vendor_email", email);
  }, [name, email]);

  // Fetch vendors on load
  async function fetchVendors() {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/vendors/all`
      );
      const data = await res.json();
      if (data.success) {
        setVendors(data.vendors);
      }
    } catch (err) {
      console.error("Fetch vendors error:", err);
    }
  }

  useEffect(() => {
    fetchVendors();
  }, []);

  // Add vendor
  async function add() {
    if (!name.trim() || !email.trim()) return;

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/vendors/add`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email }),
        }
      );

      const data = await res.json();

      if (data.success) {
        setVendors((s) => [data.vendor, ...s]);
        setName("");
        setEmail("");
        localStorage.removeItem("vendor_name");
        localStorage.removeItem("vendor_email");
        setModalOpen(true);
      } else {
        alert(data.error || "Failed to add vendor");
      }
    } catch (err) {
      console.error("Add vendor error:", err);
    }
  }

  async function removeVendor(id: string) {
    if (!id) return;

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/vendors/delete/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (data.success) {
        setVendors((prev: any[]) => prev.filter((v) => v._id !== id));
      } else {
        console.error("Delete failed:", data.error);
        alert("Failed to delete vendor");
      }
    } catch (err) {
      console.error("Delete vendor error:", err);
      alert("Server Error:");
    }
  }

  return (
    <div className="p-6 font-outfit">
      <h2 className="text-3xl font-bold text-[#2E1F1B] mb-6">Vendors</h2>

      {/* Add Vendor Form */}
      <div className="bg-white p-6 rounded-xl shadow-md mb-6 flex flex-col md:flex-row gap-4">
        <input
          value={name}
          required
          onChange={(e) => setName(e.target.value)}
          className="flex-1 p-3 border text-[#2E1F1B] border-gray-300 rounded-lg focus:ring-1 focus:ring-[#2E1F1B] bg-gray-100"
          placeholder="Vendor Name"
        />
        <input
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 p-3 border text-[#2E1F1B] border-gray-300 rounded-lg focus:ring-1 focus:ring-[#2E1F1B] bg-gray-100"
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
              <th className="py-3 px-4 text-left font-medium text-[#2E1F1B]">
                Name
              </th>
              <th className="py-3 px-4 text-left font-medium text-[#2E1F1B]">
                Email
              </th>
              <th className="py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {vendors.length > 0 ? (
              vendors.map((v: any, idx) => (
                <tr
                  key={v._id}
                  className={`${
                    idx % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-gray-100 transition`}
                >
                  <td className="py-3 px-4 text-black">{v.name}</td>
                  <td className="py-3 px-4 text-black">{v.email}</td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => {
                        if (
                          window.confirm(
                            "Are you sure you want to delete this vendor?"
                          )
                        ) {
                          removeVendor(v._id);
                        }
                      }}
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
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Vendor Successfully!"
        message="Added new vendor to the list."
      />
    </div>
  );
}
