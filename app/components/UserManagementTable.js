"use client";

/**
 * @typedef {Object} User
 * @property {number} id
 * @property {string} email
 * @property {string} role
 * @property {boolean} active
 */

/**
 * @param {{
 *   users: User[],
 *   onEdit: (user: User) => void,
 *   onDeactivate: (user: User) => void
 * }} props
 */
export default function UserManagementTable({ users = [], onEdit, onDeactivate }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full table-auto border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left">ID</th>
            <th className="border px-4 py-2 text-left">Email</th>
            <th className="border px-4 py-2 text-left">Role</th>
            <th className="border px-4 py-2 text-left">Status</th>
            <th className="border px-4 py-2 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 && (
            <tr>
              <td
                colSpan={5}
                className="text-center py-4 text-gray-500 border"
              >
                No users found.
              </td>
            </tr>
          )}

          {users.map((u) => (
            <tr key={u.id} className="border-b hover:bg-gray-50">
              <td className="border px-4 py-2">{u.id}</td>
              <td className="border px-4 py-2">{u.email}</td>
              <td className="border px-4 py-2">{u.role}</td>
              <td className="border px-4 py-2">
                {u.active ? "Active" : "Inactive"}
              </td>

              <td className="border px-4 py-2 space-x-2">
                <button
                  onClick={() => onEdit(u)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => onDeactivate(u)}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                >
                  Deactivate
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}