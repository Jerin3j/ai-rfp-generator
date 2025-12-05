import { useState } from "react";

export function Compare({ rfps, responses }: any) {
  const [selectedRfp, setSelectedRfp] = useState(rfps[0]?.id || "");
  const filteredResponses = responses.filter((r: any) => r.rfpId === selectedRfp);

  function generateComparison() {
    // aiCompareVendors(selectedRfp) 
  }

  return (
    <div className="p-6 font-outfit">
      <h2 className="text-2xl font-semibold text-[#2E1F1B] mb-5">Compare Proposals</h2>

      <div className="border p-5 bg-white rounded mb-6">
        <label className="block mb-2 font-medium text-[#2E1F1B]">Select RFP</label>
        <select
          value={selectedRfp}
          onChange={(e) => setSelectedRfp(e.target.value)}
          className="p-3 border rounded w-full"
        >
          {rfps.map((rfp: any) => (
            <option key={rfp.id} value={rfp.id}>
              {rfp.items?.map((i: any) => i.name).join(", ")}
            </option>
          ))}
        </select>
      </div>

      <div className="border p-5 bg-white rounded mb-6">
        <h3 className="text-xl font-semibold mb-3 text-[#2E1F1B]">Vendor Responses</h3>
        {filteredResponses.length === 0 ? (
          <div className="text-gray-500">No vendor responses for this RFP.</div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="py-2">Vendor</th>
                <th>Price</th>
                <th>Delivery</th>
                <th>Warranty</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredResponses.map((res: any) => (
                <tr key={res.id} className="border-t">
                  <td className="py-2">{res.vendor}</td>
                  <td>{res.total}</td>
                  <td>{res.delivery}</td>
                  <td>{res.warranty}</td>
                  <td>
                    <button className="px-3 py-1 border rounded text-sm">
                      View JSON
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="flex justify-end">
        <button
          onClick={generateComparison}
          className="px-6 py-3 bg-[#2E1F1B] text-white rounded"
        >
          Compare & Get Recommendation
        </button>
      </div>
    </div>
  );
}
