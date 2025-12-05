import { useState } from "react";

export function SendRFP() {
  // Dummy RFP data
  const [rfps] = useState([
    {
      id: 1,
      items: [
        { name: "Laptop", qty: 20, specs: "16GB 512GB" },
        { name: "Monitor", qty: 15, specs: "27-inch" },
      ],
      budget: "₹5,00,000",
    },
    {
      id: 2,
      items: [
        { name: "Printer", qty: 5, specs: "Laser" },
        { name: "Scanner", qty: 3, specs: "High speed" },
      ],
      budget: "₹2,00,000",
    },
  ]);

  // Dummy vendor data
  const [vendors] = useState([
    { id: "v1", name: "HP Solutions", email: "hp@example.com" },
    { id: "v2", name: "Dell Systems", email: "dell@example.com" },
    { id: "v3", name: "Lenovo Tech", email: "lenovo@example.com" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedVendors, setSelectedVendors] = useState<any>({});
  const [currentRfp, setCurrentRfp] = useState<any>(null);

  function toggleVendor(id: string) {
    setSelectedVendors((s: any) => ({ ...s, [id]: !s[id] }));
  }

  function openModal(rfp: any) {
    setCurrentRfp(rfp);
    setSelectedVendors({});
    setShowModal(true);
  }

  function sendRfp() {
    const selectedVendorList = vendors.filter((v) => selectedVendors[v.id]);
    if (!selectedVendorList.length) {
      alert("Please select at least one vendor.");
      return;
    }

    alert(
      `RFP "${currentRfp.items.map((i: any) => i.name).join(", ")}" sent to: ${selectedVendorList
        .map((v) => v.name)
        .join(", ")}`
    );

    setShowModal(false);
    setSelectedVendors({});
    setCurrentRfp(null);
  }

  return (
    <div className="p-6 font-outfit text-[#2E1F1B]">
      <h2 className="text-3xl font-bold mb-6">Send RFP</h2>

      {/* RFP Table */}
      <div className="bg-white rounded-xl shadow-md overflow-auto">
        <table className="w-full table-auto border-collapse text-[#2E1F1B]">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left font-medium">My RFP Items</th>
              <th className="py-3 px-4 text-left font-medium">Budget</th>
              <th className="py-3 px-4"></th>
            </tr>
          </thead>
          <tbody>
            {rfps.map((r) => (
              <tr
                key={r.id}
                className="bg-white hover:bg-gray-50 transition"
              >
                <td className="py-3 px-4">{r.items.map((i) => i.name).join(", ")}</td>
                <td className="py-3 px-4">{r.budget}</td>
                <td className="py-3 px-4">
                  <button
                    onClick={() => openModal(r)}
                    className="px-4 py-2 bg-[#2E1F1B] text-white rounded-lg hover:bg-[#3a261f] transition"
                  >
                    Send
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && currentRfp && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative text-[#2E1F1B]">
            <h3 className="text-xl font-semibold mb-4">Send RFP to Vendors</h3>
            <div className="max-h-60 overflow-auto mb-4">
              {vendors.map((v) => (
                <label
                  key={v.id}
                  className="flex justify-between items-center border p-3 rounded-lg mb-2 cursor-pointer hover:bg-gray-50"
                >
                  <div>
                    <div className="font-medium">{v.name}</div>
                    <div className="text-sm">{v.email}</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={!!selectedVendors[v.id]}
                    onChange={() => toggleVendor(v.id)}
                  />
                </label>
              ))}
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border rounded-lg hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={sendRfp}
                className="px-4 py-2 bg-[#2E1F1B] text-white rounded-lg hover:bg-[#3a261f] transition"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
