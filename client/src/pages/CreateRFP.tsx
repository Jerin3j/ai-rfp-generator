import { useState } from "react";
import { LoadingDots } from "../components/LoadingDots";

export function CreateRFP({ rfpList, setRfpList }: any) {
  const [text, setText] = useState("");
  const [preview, setPreview] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"preview" | "json">("preview");

  function generate() {
    if (!text.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const mock = {
        id: Date.now(),
        items: [
          { name: "Laptop", qty: 20, specs: "16GB 512GB" },
          { name: "Monitor", qty: 15, specs: "27-inch" },
        ],
        budget: "₹5,00,000",
      };
      setPreview(mock);
      setLoading(false);
      setTab("preview");
    }, 900);
  }

  function saveRfp() {
    if (!preview) return;
    setRfpList((s: any) => [preview, ...s]);
    setPreview(null);
    setText("");
  }

  return (
   <div className="p-3 font-outfit flex flex-col items-center text-[#2E1F1B] h-1">
      <h2 className="text-4xl font-bold mb-8">Create RFP</h2>

      {/* Centered Input Box */}
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-2xl flex flex-col items-center">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          className="w-full p-4 border border-gray-300 rounded-lg focus:ring-1 focus:ring-[#2E1F1B] focus:outline-none transition text-[#2E1F1B] bg-gray-100"
          placeholder="Describe your RFP requirements..."
        />
        <p className="text-[#2E1F1B] mt-2 text-sm">
          Enter details about the items you want to request. Example: 20 laptops with 16GB RAM.
        </p>

        <div className="flex gap-4 mt-4 w-full">
          <button
            onClick={generate}
            className="flex-1 px-4 py-2 bg-[#2E1F1B] text-white rounded-lg hover:bg-[#3a261f] transition flex justify-center items-center"
          >
            {loading ? <LoadingDots /> : "Generate RFP"}
          </button>
          <button
            onClick={() => {
              setText("");
              setPreview(null);
            }}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition text-[#2E1F1B]"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Preview Box */}
      <div className="bg-white rounded-xl shadow-md w-full max-w-3xl mt-8 p-6 flex flex-col">
        {/* Tabs */}
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => setTab("preview")}
            className={`px-4 py-2 rounded-t-lg font-medium ${
              tab === "preview" ? "bg-[#2E1F1B] text-white" : "bg-gray-100 text-[#2E1F1B]"
            }`}
          >
            Preview
          </button>
          <button
            onClick={() => setTab("json")}
            className={`px-4 py-2 rounded-t-lg font-medium ${
              tab === "json" ? "bg-[#2E1F1B] text-white" : "bg-gray-100 text-[#2E1F1B]"
            }`}
          >
            JSON
          </button>
        </div>

        <div className="flex-1 overflow-auto p-4 border-t border-gray-200 rounded-b-lg min-h-[200px]">
          {preview ? (
            tab === "preview" ? (
              <div className="space-y-2 text-[#2E1F1B]">
                {preview.items.map((item: any, idx: number) => (
                  <div key={idx} className="p-3 border rounded-lg">
                    <p>
                      <span className="font-semibold">{item.name}</span> - Qty: {item.qty} - Specs: {item.specs}
                    </p>
                  </div>
                ))}
                <p className="mt-2 font-semibold">Budget: {preview.budget}</p>
              </div>
            ) : (
              <pre className="text-sm bg-gray-50 p-4 rounded-lg shadow-inner text-[#2E1F1B]">
                {JSON.stringify(preview, null, 2)}
              </pre>
            )
          ) : (
            <div className="flex items-center justify-center h-full text-[#2E1F1B] text-center">
              No RFP generated yet.
            </div>
          )}
        </div>

        {/* Save / Clear Buttons */}
        <div className="flex gap-4 mt-4">
          <button
            onClick={saveRfp}
            disabled={!preview}
            className={`flex-1 px-4 py-2 rounded-lg text-white transition ${
              preview
                ? "bg-[#2E1F1B] hover:bg-[#3a261f]"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Save RFP
          </button>
          <button
            onClick={() => setPreview(null)}
            disabled={!preview}
            className={`flex-1 px-4 py-2 border rounded-lg transition ${
              preview
                ? "border-gray-300 hover:bg-gray-100 text-[#2E1F1B]"
                : "border-gray-200 text-gray-300 cursor-not-allowed"
            }`}
          >
            Clear Preview
          </button>
        </div>
      </div>
    </div>
  );
}
