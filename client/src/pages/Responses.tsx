import { useState } from "react";

export function Responses() {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchEmails() {
    try {
      setLoading(true);

      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/gmail/vendor-replies`
      );
      const data = await res.json();

      const mapped = data.messages.map((msg: any) => ({
        id: msg.id,
        from: msg.from?.split("<")[0].trim(),
        date: msg.date?.split(" ").slice(0, 4).join(" ") || "—",
        subject: msg.subject || "_",
        extracted: msg.extracted?.clean_body || "(no content)",
      }));

      setResponses(mapped);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 font-outfit">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-[#2E1F1B]">
          Vendor Email Replies
        </h2>

        {/* FETCH BUTTON */}
        <button
          onClick={fetchEmails}
          className="px-4 py-2 bg-[#2E1F1B] text-white rounded-lg hover:opacity-90"
        >
          {loading ? "Fetching..." : "Fetch Replies"}
        </button>
      </div>

      <div className="overflow-x-auto border rounded-lg bg-white">
        <table className="w-full text-left">
          <thead className="bg-[#F3EDE9] text-[#2E1F1B]">
            <tr>
              <th className="p-3 font-semibold">From</th>
              <th className="p-3 font-semibold">Subject</th>
              <th className="p-3 font-semibold">Date</th>
              <th className="p-3 font-semibold">Message</th>
            </tr>
          </thead>

          <tbody>
            {responses.map((m: any) => (
              <tr key={m.id} className="border-t hover:bg-[#FAF7F5]">
                <td className="p-3 text-gray-700">{m.from}</td>
                <td className="p-3 text-gray-700">{m.subject}</td>
                <td className="p-3 text-gray-700">{m.date}</td>
                <td className="p-3 text-gray-700 whitespace-pre-line">
                  {m.extracted}
                </td>
              </tr>
            ))}

            {responses.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="p-4 text-center text-gray-500 italic"
                >
                  Click "Fetch Replies" to load vendor messages.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
