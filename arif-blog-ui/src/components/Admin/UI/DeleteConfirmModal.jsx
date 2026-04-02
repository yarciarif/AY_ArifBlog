import { FiTrash2 } from "react-icons/fi";

export const DeleteConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  isDeleting,
}) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-100 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 md:p-8 text-center shadow-2xl animate-in zoom-in duration-200">
        <div className="mx-auto w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mb-4 text-red-500">
          <FiTrash2 size={24} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Emin misiniz?</h3>
        <p className="text-gray-500 mb-8 text-sm leading-relaxed">
          Bu kayıt kalıcı olarak silinecektir. Bu işlemi geri alamazsınız.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="flex-1 py-2.5 border border-gray-200 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 transition-all order-2 sm:order-1"
          >
            Vazgeç
          </button>
          <button
            onClick={onConfirm}
            disabled={isDeleting}
            className="flex-1 py-2.5 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600 transition-all shadow-lg shadow-red-100 order-1 sm:order-2 flex justify-center items-center"
          >
            {isDeleting ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              "Evet, Sil"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
