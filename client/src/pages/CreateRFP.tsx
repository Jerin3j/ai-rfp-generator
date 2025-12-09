import { useState, useEffect } from "react";
import { LoadingDots } from "../components/LoadingDots";
import jsPDF from "jspdf";
import Modal from "../components/Modal";

export function CreateRFP({ rfpList, setRfpList }: any) {
  const [text, setText] = useState("");
  const [preview, setPreview] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"preview" | "json">("preview");
  const [modalOpen, setModalOpen] = useState(false);

  // Load saved input and preview from localStorage
  useEffect(() => {
    const savedText = localStorage.getItem("rfp_input");
    const savedPreview = localStorage.getItem("rfp_preview");
    if (savedText) setText(savedText);
    if (savedPreview) setPreview(JSON.parse(savedPreview));
  }, []);

  // Save input and preview to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("rfp_input", text);
  }, [text]);

  useEffect(() => {
    if (preview) {
      localStorage.setItem("rfp_preview", JSON.stringify(preview));
    } else {
      localStorage.removeItem("rfp_preview");
    }
  }, [preview]);

  async function generate() {
    if (!text.trim()) return;

    setLoading(true);
    setPreview(null);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/rfp/generate`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        }
      );

      const data = await res.json();
      setPreview(data);
      setTab("preview");
    } catch (err) {
      console.error("Generate RFP error:", err);
      alert("Failed to generate RFP");
    }

    setLoading(false);
  }

  async function saveRfpToDb() {
    if (!preview) return;

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/rfp/save-rfp`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ input: text, rfp: preview }),
        }
      );
      const data = await res.json();
      if (data.success) {
        setModalOpen(true);
        setRfpList((s: any) => [preview, ...s]);
        setPreview(null);
        setText("");
      } else {
        alert("Failed to save RFP to DB");
      }
    } catch (err) {
      console.error("Save RFP error:", err);
      alert("Failed to save RFP to DB");
    }
  }

  function saveRfpAsPdf() {
    if (!preview) return;
    const doc = new jsPDF();
    let y = 10;

    preview.rfp_text.split("\n").forEach((line: string) => {
      if (line.startsWith("Request for Proposal:")) {
        doc.setFontSize(18);
        doc.setFont("helvetica", "bold");
        doc.text(line, 10, y);
        y += 10;
      } else if (line.endsWith(":")) {
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text(line, 10, y);
        y += 8;
      } else if (line.startsWith("*")) {
        doc.setFontSize(12);
        doc.setFont("helvetica", "normal");
        doc.text(`• ${line.slice(2)}`, 12, y);
        y += 7;
      } else {
        doc.setFontSize(12);
        doc.setFont("helvetica", "normal");
        doc.text(line, 10, y);
        y += 7;
      }

      if (y > 280) {
        doc.addPage();
        y = 10;
      }
    });

    doc.save("RFP.pdf");
  }

  return (
    <div className="p-3 font-outfit flex flex-col items-center text-[#2E1F1B] h-1">
      <h2 className="text-4xl font-bold mb-8">Create RFP</h2>

      {/* Input Box */}
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-2xl flex flex-col items-center">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          className="w-full p-4 border border-gray-300 rounded-lg focus:ring-1 focus:ring-[#2E1F1B] focus:outline-none transition text-[#2E1F1B] bg-gray-100"
          placeholder="Describe your RFP requirements..."
        />
        <p className="text-[#2E1F1B] mt-2 text-sm">
          Enter details about the items you want to request. Example: 20 laptops
          with 16GB RAM.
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
              tab === "preview"
                ? "bg-[#2E1F1B] text-white"
                : "bg-gray-100 text-[#2E1F1B]"
            }`}
          >
            Preview
          </button>
          <button
            onClick={() => setTab("json")}
            className={`px-4 py-2 rounded-t-lg font-medium ${
              tab === "json"
                ? "bg-[#2E1F1B] text-white"
                : "bg-gray-100 text-[#2E1F1B]"
            }`}
          >
            JSON
          </button>
        </div>

        <div className="flex-1 overflow-auto p-4 border-t border-gray-200 rounded-b-lg min-h-[200px]">
          {preview ? (
            tab === "preview" ? (
              <div className="text-[#2E1F1B] whitespace-pre-line">
                <div className="p-4 bg-white shadow rounded-lg">
                  {preview.rfp_text.split("\n").map((line: any, idx: any) => {
                    if (line.startsWith("Request for Proposal:")) {
                      return (
                        <h2 key={idx} className="text-2xl font-bold">
                          {line}
                        </h2>
                      );
                    }
                    if (line.endsWith(":")) {
                      return (
                        <h3 key={idx} className="text-xl font-semibold mt-4">
                          {line}
                        </h3>
                      );
                    }
                    if (line.startsWith("*")) {
                      return (
                        <li key={idx} className="ml-6 list-disc">
                          {line.slice(2)}
                        </li>
                      );
                    }
                    return (
                      <p key={idx} className="text-gray-700">
                        {line}
                      </p>
                    );
                  })}

                  {/* Save PDF button inside preview */}
                  <div className="mt-4">
                    <button
                      onClick={saveRfpAsPdf}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                      Save as PDF
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <pre className="text-sm bg-gray-50 p-4 rounded-lg shadow-inner text-[#2E1F1B]">
                {JSON.stringify(preview.rfp_json, null, 2)}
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
            onClick={saveRfpToDb}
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
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="🎉 RFP Created Successfully!"
        message="Your RFP has been created and saved."
      />
    </div>
  );
}
