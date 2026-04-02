import { useEffect, useState } from "react";
import useProjectStore from "../../store/useProjectStore";
import api from "../../api/axiosInstance";
import { AdminPageHeader } from "../../components/Admin/UI/AdminPageHeader";
import { AdminDataTable } from "../../components/Admin/UI/AdminDataTable";
import { DeleteConfirmModal } from "../../components/Admin/UI/DeleteConfirmModal";
import { ProjectFormModal } from "../../components/Admin/UI/ProjectFormModal";

const ProjectManager = () => {
  const { projects, fetchProjects } = useProjectStore();

  // Modallar için State'ler
  const [deleteId, setDeleteId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    link: "",
    github: "",
  });

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // Modal Açma/Kapama Mantığı
  const openForm = (project = null) => {
    if (project) {
      setEditingProject(project);
      setFormData(project);
    } else {
      setEditingProject(null);
      setFormData({ title: "", description: "", link: "", github: "" });
    }
    setIsFormOpen(true);
  };

  // Create & Update İşlemi
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProject) {
        await api.put(`/projects`, formData);
      } else {
        await api.post("/projects", formData);
      }
      setIsFormOpen(false);
      fetchProjects();
    } catch {
      alert("İşlem başarısız!");
    }
  };

  // Silme İşlemi
  const handleConfirmDelete = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    try {
      await api.delete(`/projects/${deleteId}`);
      fetchProjects();
      setDeleteId(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const projectColumns = [
    {
      header: "Proje",
      render: (item) => (
        <div className="flex flex-col">
          <span className="font-bold text-gray-900 sm:text-base text-sm truncate max-w-[150px] md:max-w-xs">
            {item.title}
          </span>
          <span className="text-xs text-gray-400 line-clamp-1 hidden sm:block">
            {item.description}
          </span>
        </div>
      ),
    },
    {
      header: "Bağlantılar",
      className: "hidden md:table-cell",
      render: (item) => (
        <div className="flex gap-2 text-indigo-500 text-xs">
          {item.github && <span className="hover:underline">Github</span>}
          {item.link && <span className="hover:underline">Demo</span>}
        </div>
      ),
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 md:p-8">
      <AdminPageHeader
        title="Projeler"
        subtitle="Portfolyo içeriklerini buradan yönetebilirsiniz."
        onAdd={() => openForm()}
      />

      <AdminDataTable
        columns={projectColumns}
        data={projects}
        onEdit={(item) => openForm(item)}
        onDelete={(id) => setDeleteId(id)}
      />

      {/* Form Modalı (Ekle/Düzenle) */}
      <ProjectFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
        formData={formData}
        setFormData={setFormData}
        isEdit={!!editingProject}
      />

      {/* Silme Onay Modalı */}
      <DeleteConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default ProjectManager;
