export default function Settings() {
  return (
    <div className="bg-white rounded-xl shadow p-6 max-w-xl">
      <h2 className="text-xl font-semibold mb-4">
        Settings
      </h2>

      <form className="space-y-4">
        <div>
          <label className="block text-sm mb-1">
            Admin Name
          </label>
          <input
            className="w-full border rounded px-3 py-2"
            defaultValue="Admin"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">
            Email
          </label>
          <input
            className="w-full border rounded px-3 py-2"
            defaultValue="admin@mail.com"
          />
        </div>

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Save Changes
        </button>
      </form>
    </div>
  );
}
