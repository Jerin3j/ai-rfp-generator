export function Responses({ responses }: any) {
  return (
    <div className="p-6 font-outfit">
      <h2 className="text-2xl font-semibold text-[#2E1F1B] mb-4">Responses</h2>
      <div className="border p-4 bg-white rounded">
        <table className="w-full">
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Total</th>
              <th>Delivery</th>
              <th>Warranty</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {responses.map((r: any) => (
              <tr key={r.id} className="border-t">
                <td className="py-2">{r.vendor}</td>
                <td>{r.total}</td>
                <td>{r.delivery}</td>
                <td>{r.warranty}</td>
                <td>
                  <button className="px-2 py-1 border rounded">
                    View JSON
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
