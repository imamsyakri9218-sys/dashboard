import StatCard from "../components/StatCard";
import BookingTable from "../components/BookingTable";

export default function Dashboard() {
  const recentBookings = [
    { id: 1, customer: "Andi", date: "2026-01-10", status: "Confirmed" },
    { id: 2, customer: "Budi", date: "2026-01-11", status: "Pending" },
    { id: 3, customer: "Siti", date: "2026-01-12", status: "Cancelled" },
  ];

  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Overview</h2>
        <p className="text-gray-500 text-sm">
          Ringkasan aktivitas terbaru
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Total Booking" value="128" />
        <StatCard title="Active Users" value="64" />
        <StatCard title="Revenue" value="Rp 12.500.000" />
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4">
          Recent Bookings
        </h3>
        <BookingTable bookings={recentBookings} />
      </div>
    </>
  );
}
