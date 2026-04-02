import { FiEdit2, FiTrash2 } from "react-icons/fi";

export const AdminDataTable = ({ columns, data, onEdit, onDelete }) => (
  <div className="w-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[600px]">
        <thead className="bg-gray-50/50 border-b border-gray-100">
          <tr>
            {columns.map((col, index) => (
              <th
                key={index}
                className={`px-4 md:px-6 py-4 font-semibold text-gray-600 text-sm ${col.className || ""}`}
              >
                {col.header}
              </th>
            ))}
            <th className="px-4 md:px-6 py-4 font-semibold text-gray-600 text-right text-sm">
              İşlemler
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {data.map((item) => (
            <tr
              key={item.id}
              className="hover:bg-indigo-50/10 transition-colors group"
            >
              {columns.map((col, index) => (
                <td
                  key={index}
                  className={`px-4 md:px-6 py-4 text-sm ${col.className || ""}`}
                >
                  {col.render ? col.render(item) : item[col.accessor]}
                </td>
              ))}
              <td className="px-4 md:px-6 py-4 text-right">
                <div className="flex justify-end gap-1 md:gap-2">
                  <button
                    onClick={() => onEdit(item)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <FiEdit2 size={16} />
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
