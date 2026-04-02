import React, { useEffect, useState } from "react";
import useExperienceStore from "../../store/useExperienceStore";
import { AdminPageHeader } from "../../components/Admin/UI/AdminPageHeader";
import { AdminDataTable } from "../../components/Admin/UI/AdminDataTable";
import { DeleteConfirmModal } from "../../components/Admin/UI/DeleteConfirmModal";
import { ExperienceFormModal } from "../../components/Admin/UI/ExperienceFormModal";

const ExperienceManager = () => {
  const { experiences, fetchExperiences, deleteExperience, loading } =
    useExperienceStore();

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    fetchExperiences();
  }, [fetchExperiences]);

  const columns = [
    {
      header: "Pozisyon",
      accessor: "title",
      className: "font-bold text-gray-800",
    },
    {
      header: "Şirket",
      accessor: "company",
      className: "text-indigo-600 font-medium",
    },
    { header: "Süre", accessor: "duration" },
  ];

  const handleDeleteConfirm = async () => {
    const res = await deleteExperience(selectedId);
    if (res.success) setIsDeleteModalOpen(false);
  };

  return (
    <div className="p-6 lg:p-10 bg-gray-50/30 min-h-screen">
      <AdminPageHeader
        title="Deneyimler"
        subtitle="Kariyer geçmişini buradan yönetebilirsin."
        buttonText="Yeni Deneyim"
        onAdd={() => {
          setEditingItem(null);
          setIsFormModalOpen(true);
        }}
      />

      <AdminDataTable
        columns={columns}
        data={experiences}
        onEdit={(item) => {
          setEditingItem(item);
          setIsFormModalOpen(true);
        }}
        onDelete={(id) => {
          setSelectedId(id);
          setIsDeleteModalOpen(true);
        }}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        isDeleting={loading}
      />

      {/* ExperienceFormModal buraya gelecek */}
      <ExperienceFormModal
        key={editingItem ? `edit-${editingItem.id}` : "create"} // Key değişince modal sıfırlanır
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        initialData={editingItem}
      />
    </div>
  );
};

export default ExperienceManager;
