export default function UsersTable({ users, onEdit, onDelete }) {
  return (
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-gray-50">
          <th className="p-3 border text-left">Name</th>
          <th className="p-3 border text-left">Email</th>
          <th className="p-3 border text-left">Role</th>
          <th className="p-3 border text-left">Action</th>
        </tr>
      </thead>

      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td className="p-3 border">{u.name}</td>
            <td className="p-3 border">{u.email}</td>
            <td className="p-3 border">{u.role}</td>
            <td className="p-3 border space-x-2">
              <button
                onClick={() => onEdit(u)}
                className="px-3 py-1 text-sm rounded bg-yellow-400 text-white"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(u.id)}
                className="px-3 py-1 text-sm rounded bg-red-500 text-white"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
