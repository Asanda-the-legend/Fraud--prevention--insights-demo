"use client";

/**
 * @typedef {Object} AuditLog
 * @property {string} timestamp
 * @property {string} user
 * @property {string} action
 * @property {string|Object} details
 * @property {string|number} [id]
 */

/**
 * @param {{ logs: AuditLog[] }} props
 */
export default function AuditTrailTable({ logs = [] }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full table-auto border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left">Timestamp</th>
            <th className="border px-4 py-2 text-left">User</th>
            <th className="border px-4 py-2 text-left">Action</th>
            <th className="border px-4 py-2 text-left">Details</th>
          </tr>
        </thead>

        <tbody>
          {logs.length === 0 && (
            <tr>
              <td
                colSpan={4}
                className="text-center py-4 text-gray-500 border"
              >
                No audit logs available
              </td>
            </tr>
          )}

          {logs.map((log) => (
            <tr key={log.id || `${log.timestamp}-${log.action}`}>
              <td className="border px-4 py-2">
                {log.timestamp
                  ? new Date(log.timestamp).toLocaleString()
                  : "—"}
              </td>

              <td className="border px-4 py-2">
                {log.user || "Unknown"}
              </td>

              <td className="border px-4 py-2">
                {log.action || "—"}
              </td>

              <td className="border px-4 py-2">
                {typeof log.details === "object"
                  ? JSON.stringify(log.details)
                  : log.details || "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}