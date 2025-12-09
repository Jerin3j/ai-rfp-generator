import { useEffect, useState } from "react";
import Modal from "../components/Modal";

type Vendor = {
  _id?: string;
  name: string;
  email: string;
};

export function SendRFP() {
  const [rfps, setRfps] = useState<any[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedVendors, setSelectedVendors] = useState<any>({});
  const [currentRfp, setCurrentRfp] = useState<any>(null);
   const [modalOpen, setModalOpen] = useState(false);

  // Fetch RFPs
  useEffect(() => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}/api/rfp/all`)
      .then((res) => res.json())
      .then((data) => setRfps(data.rfps || []))
      .catch((err) => console.error("Failed to fetch RFPs:", err));
  }, []);

  // Fetch Vendors
  useEffect(() => {
    fetch(`${import.meta.env.VITE_BACKEND_URL}/api/vendors/all`)
      .then((res) => res.json())
      .then((data) => setVendors(data.vendors || []))
      .catch((err) => console.error("Failed to fetch vendors:", err));
  }, []);

  function toggleVendor(id: string) {
    setSelectedVendors((s: any) => ({ ...s, [id]: !s[id] }));
  }

  function openModal(rfp: any) {
    setCurrentRfp(rfp);
    setSelectedVendors({});
    setShowModal(true);
  }

  async function sendRfp() {
    const selectedVendorList = vendors.filter((v) => selectedVendors[v._id!]);

    if (!selectedVendorList.length) {
      alert("Please select at least one vendor.");
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/rfp/send`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            rfpId: currentRfp._id,
            vendors: selectedVendorList.map((v) => v.email),
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        setModalOpen(true);
      } else {
        alert("Failed to send RFP.");
      }
    } catch (err) {
      console.error("Send RFP error:", err);
      alert("Failed to send RFP.");
    }

    setShowModal(false);
    setSelectedVendors({});
    setCurrentRfp(null);
  }

  return (
    <div className="p-6 font-outfit text-[#2E1F1B]">
      <h2 className="text-3xl font-bold mb-6">Send RFP</h2>

      <div className="space-y-4">
        {rfps.map((r) => (
          <div key={r._id} className="p-4 border rounded-lg shadow-sm bg-white">
            <div className="mb-2">
              <strong>RFP Summary:</strong>
              <p className="whitespace-pre-line">{r.rfp_text}</p>
            </div>

            <button
              onClick={() => openModal(r)}
              className="px-4 py-2 bg-[#2E1F1B] text-white rounded-lg hover:bg-[#3a261f] transition"
            >
              Send to Vendors
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && currentRfp && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative text-[#2E1F1B]">
            <h3 className="text-xl font-semibold mb-4">Send RFP to Vendors</h3>
            <div className="max-h-60 overflow-auto mb-4 space-y-2">
              {vendors.map((v) => (
                <label
                  key={v._id}
                  className="flex justify-between items-center border p-3 rounded-lg cursor-pointer hover:bg-gray-50"
                >
                  <div>
                    <div className="font-medium">{v.name}</div>
                    <div className="text-sm">{v.email}</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={!!selectedVendors[v._id!]}
                    onChange={() => toggleVendor(v._id!)}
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
           <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="🎉 RFP Sent Successfully!"
        message="Your RFP has been delivered to the selected vendors."
      />
    </div>
  );
}
