import { FiPlus } from "react-icons/fi";

export const AdminPageHeader = ({
  title,
  subtitle,
  onAdd,
  buttonText = "Yeni Ekle",
}) => (
  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
    <div className="w-full sm:w-auto">
      <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
        {title}
      </h2>
      <p className="text-gray-500 mt-1 text-sm">{subtitle}</p>
    </div>
    <button
      onClick={onAdd}
      className="w-full sm:w-auto flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-md active:scale-95"
    >
      <FiPlus className="text-lg" />
      {buttonText}
    </button>
  </div>
);
