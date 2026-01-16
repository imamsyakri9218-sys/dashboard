import { useState } from "react";
import UsersTable from "../components/UsersTable";
import AddUserModal from "../components/AddUserModal";
import EditUserModal from "../components/EditUserModal";

export default function Users() {
  const [users, setUsers] = useState([
    { id: 1, name: "Admin", email: "admin@mail.com", role: "Administrator" },
    { id: 2, name: "User", email: "user@mail.com", role: "User" },
  ]);

  const [showAdd, setShowAdd] = useState(false);
  const [editUser, setEditUser] = useState(null);

  function addUser(user) {
    setUsers([...users, user]);
  }

  function updateUser(updated) {
    setUsers(users.map((u) => (u.id === updated.id ? updated : u)));
  }

  function deleteUser(id) {
    if (!confirm("Delete this user?")) return;
    setUsers(users.filter((u) => u.id !== id));
  }

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Users</h2>

        <button
          onClick={() => setShowAdd(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + Add User
        </button>
      </div>

      <UsersTable
        users={users}
        onEdit={(u) => setEditUser(u)}
        onDelete={deleteUser}
      />

      {showAdd && (
        <AddUserModal
          onClose={() => setShowAdd(false)}
          onSave={addUser}
        />
      )}

      {editUser && (
        <EditUserModal
          user={editUser}
          onClose={() => setEditUser(null)}
          onUpdate={updateUser}
        />
      )}
    </div>
  );
}
