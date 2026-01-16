export default function BookingTable({ bookings = [], onDelete }) {
  function badge(status) {
    if (status === "Confirmed") {
      return "bg-green-100 text-green-700";
    }
    if (status === "Pending") {
      return "bg-yellow-100 text-yellow-700";
    }
    return "bg-red-100 text-red-700";
  }

  return (
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-gray-50">
          <th className="p-3 border text-left">Customer</th>
          <th className="p-3 border text-left">Date</th>
          <th className="p-3 border text-left">Status</th>
          {onDelete && (
            <th className="p-3 border text-left">Action</th>
          )}
        </tr>
      </thead>

      <tbody>
        {bookings.length === 0 && (
          <tr>
            <td
              colSpan={onDelete ? 4 : 3}
              className="p-4 text-center text-gray-500"
            >
              No bookings available
            </td>
          </tr>
        )}

        {bookings.map((b) => (
          <tr key={b.id}>
            <td className="p-3 border">{b.customer}</td>
            <td className="p-3 border">{b.date}</td>
            <td className="p-3 border">
              <span
                className={`px-2 py-1 rounded text-xs font-semibold ${badge(
                  b.status
                )}`}
              >
                {b.status}
              </span>
            </td>

            {onDelete && (
              <td className="p-3 border">
                <button
                  onClick={() => onDelete(b.id)}
                  className="px-3 py-1 bg-red-500 text-white rounded text-xs"
                >
                  Delete
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
