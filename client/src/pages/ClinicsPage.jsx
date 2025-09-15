import { useState, useEffect, useRef } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";
import { useClinic } from "@/hooks/useClinic";
import { DataTable, TableHeader } from "@/components/table";
import { Loader } from "@/components/common/Loader";
import { Modal } from "@/components/common/Modal";
import { ConfirmationModal } from "@/components/common/ConfirmationModal";

const ClinicsPage = () => {
  const {
    clinics,
    loading,
    error,
    isSubmitting,
    fetchActiveClinicsData,
    createClinic,
    editClinic,
    removeClinic,
    clearError,
  } = useClinic();

  const clinicFields = [
    {
      name: "name",
      label: "Clinic Name",
      type: "text",
      placeholder: "Enter clinic name",
      maxLength: 100,
      isRequired: true,
    },
  ];

  const formInit = {
    name: "",
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState("10");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [clinicToDelete, setClinicToDelete] = useState(null);
  const [currentClinic, setCurrentClinic] = useState(null);
  const [formData, setFormData] = useState(formInit);
  const hasFetchedData = useRef(false);

  useEffect(() => {
    if (hasFetchedData.current) return;
    hasFetchedData.current = true;

    const loadClinics = async () => {
      const result = await fetchActiveClinicsData();
      if (!result.success && result.error) {
        toast.error(result.error);
      }
    };

    loadClinics();
  }, [fetchActiveClinicsData]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      clearError();
    }
  }, [error, clearError]);

  const handleAddClinic = async () => {
    const result = await createClinic(formData);
    if (result.success) {
      setFormData(formInit);
      setIsAddDialogOpen(false);
      toast.success("Clinic added successfully");
    } else {
      toast.error(result.error || "Failed to add clinic");
    }
  };

  const handleEditClinic = async () => {
    const result = await editClinic(currentClinic.id, formData);
    if (result.success) {
      setFormData(formInit);
      setIsEditDialogOpen(false);
      setCurrentClinic(null);
      toast.success("Clinic updated successfully");
    } else {
      toast.error(result.error || "Failed to update clinic");
    }
  };

  const handleDeleteConfirm = async () => {
    const result = await removeClinic(clinicToDelete.id);
    if (result.success) {
      toast.success("Clinic deleted successfully");
    } else {
      toast.error(result.error || "Failed to delete clinic");
    }
    setIsDeleteDialogOpen(false);
    setClinicToDelete(null);
  };

  const columns = [
    {
      key: "name",
      header: "Clinic Name",
    },
    {
      key: "active",
      header: "Status",
      render: (row) => (
        <span
          className={`inline-flex items-center px-2 py-1 rounded-full font-medium ${
            row.active
              ? "bg-blue-100 text-blue-800"
              : "bg-gray-100 text-red-800"
          }`}
        >
          {row.active ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      key: "enteredDate",
      header: "Entered Date",
    },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            className="h-8 px-3 text-blue-600"
            onClick={() => handleEditClick(row)}
            disabled={isSubmitting}
          >
            <Pencil className="h-4 w-4 mr-1" />
            Edit
          </Button>
          <Button
            variant="outline"
            className="h-8 px-3 text-red-600"
            onClick={() => handleDeleteClick(row)}
            disabled={isSubmitting}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Delete
          </Button>
        </div>
      ),
    },
  ];

  const handleEditClick = (clinic) => {
    setCurrentClinic(clinic);
    setFormData({
      name: clinic.name,
    });
    setIsEditDialogOpen(true);
  };

  const handleDeleteClick = (clinic) => {
    setClinicToDelete(clinic);
    setIsDeleteDialogOpen(true);
  };

  const filteredClinics = clinics.filter((clinic) =>
    clinic.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <div className="mx-auto p-4 md:p-8">
        <TableHeader
          title="Clinics"
          subtitle="Manage clinics"
          searchQuery={searchQuery}
          searchPlaceholder="Search by name"
          onSearchChange={setSearchQuery}
          onAddNew={() => {
            setFormData(formInit);
            setIsAddDialogOpen(true);
          }}
        />

        <DataTable
          columns={columns}
          data={filteredClinics}
          selectedRows={selectedRows}
          onSelectRow={(id) => {
            const newSelected = new Set(selectedRows);
            newSelected.has(id) ? newSelected.delete(id) : newSelected.add(id);
            setSelectedRows(newSelected);
          }}
          onSelectAll={(checked) => {
            setSelectedRows(
              checked
                ? new Set(filteredClinics.map((clinic) => clinic.id))
                : new Set()
            );
          }}
          currentPage={currentPage}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={setRowsPerPage}
          selectable={false}
          emptyMessage={loading ? <Loader /> : "No clinics found"}
        />

        <Modal
          isOpen={isAddDialogOpen}
          onClose={() => setIsAddDialogOpen(false)}
          onSubmit={handleAddClinic}
          title="Add New Clinic"
          formData={formData}
          setFormData={setFormData}
          submitButtonText="Add Clinic"
          fields={clinicFields}
          isSubmitting={isSubmitting}
        />

        <Modal
          isOpen={isEditDialogOpen}
          onClose={() => setIsEditDialogOpen(false)}
          onSubmit={handleEditClinic}
          title="Edit Clinic"
          formData={formData}
          setFormData={setFormData}
          submitButtonText="Save Clinic"
          fields={clinicFields}
          isSubmitting={isSubmitting}
        />

        <ConfirmationModal
          isOpen={isDeleteDialogOpen}
          onClose={() => {
            setIsDeleteDialogOpen(false);
            setClinicToDelete(null);
          }}
          title="Delete Clinic"
          message={`Are you sure you want to delete the clinic ${clinicToDelete?.name}? This action cannot be undone.`}
          onConfirm={handleDeleteConfirm}
        />
      </div>
    </div>
  );
};

export default ClinicsPage;
