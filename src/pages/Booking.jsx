import { useState } from "react";
import BookingTable from "../components/BookingTable";

export default function Booking() {
  const [filter, setFilter] = useState("All");

  const [bookings, setBookings] = useState([
    {
      id: 1,
      customer: "Andi",
      date: "2026-01-10",
      status: "Confirmed",
    },
    {
      id: 2,
      customer: "Budi",
      date: "2026-01-11",
      status: "Pending",
    },
    {
      id: 3,
      customer: "Siti",
      date: "2026-01-12",
      status: "Cancelled",
    },
  ]);

  function deleteBooking(id) {
    if (!confirm("Delete this booking?")) return;
    setBookings(bookings.filter((b) => b.id !== id));
  }

  const filtered =
    filter === "All"
      ? bookings
      : bookings.filter((b) => b.status === filter);

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Booking List</h2>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border px-3 py-2 rounded text-sm"
        >
          <option>All</option>
          <option>Confirmed</option>
          <option>Pending</option>
          <option>Cancelled</option>
        </select>
      </div>

      <BookingTable
        bookings={filtered}
        onDelete={deleteBooking}
      />
    </div>
  );
}
