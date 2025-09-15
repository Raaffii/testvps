import { useEffect, useState, useRef } from "react";
import { Trash2, UserPlus, Notebook, Pencil, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { getStatusBadgeVariant, formatStatusDisplay } from "@/utils";
import toast from "react-hot-toast";
import { useCourse } from "@/hooks/useCourse";
import { useContacts } from "@/hooks/useContacts";
import { TableData, TableHeader } from "@/components/table";
import { ContactFilters } from "@/components/contacts";
import { Badge } from "@/components/common/Badge";
import { authService } from "@/services/authService";
import { ActionMenu } from "@/components/common/ActionMenu";

const ContactsPage = () => {
  const userInfo = authService.getUserInfo();
  const navigate = useNavigate();
  const [selectedRows, setSelectedRows] = useState(new Set());
  const hasFetchedData = useRef(false);

  const { courses, fetchCoursesData } = useCourse();

  const { contacts, loading, pagination, params, fetchContacts, onPageChange, onPageSizeChange, onSearch, onFilterChange } = useContacts();

  useEffect(() => {
    if (hasFetchedData.current) return;
    hasFetchedData.current = true;

    const loadData = async () => {
      const [coursesResult, contactsResult] = await Promise.all([fetchCoursesData(true), fetchContacts()]);

      if (!coursesResult.success || !contactsResult.success) {
        toast.error(coursesResult.error || contactsResult.error);
      }
    };

    loadData();
  }, [fetchCoursesData, fetchContacts]);

  const handleSelectAll = () => {
    const newSelected = selectedRows.size === contacts.length ? new Set() : new Set(contacts.map((item) => item.contactid));
    setSelectedRows(newSelected);
  };

  const handleSelectRow = (id) => {
    const newSelected = new Set(selectedRows);
    newSelected.has(id) ? newSelected.delete(id) : newSelected.add(id);
    setSelectedRows(newSelected);
  };

  const handleFilterChange = async ({ course, status }) => {
    const result = await onFilterChange({ course, status });
    if (!result.success) {
      toast.error(result.error);
    }
  };

  const handleSearchChange = async (query) => {
    const result = await onSearch(query);
    if (!result.success) {
      toast.error(result.error);
    }
  };

  const activeFilters = {
    courseName: params.courseName,
    status: params.status,
  };

  const columns = [
    {
      key: "name",
      header: "Name",
      width: "min-w-[280px]",
      cellClassName: "font-medium cursor-pointer hover:text-blue-600",
      render: (row) => (
        <span
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/${row.contactid}`);
          }}
          className='hover:underline'>
          {row.name}
        </span>
      ),
    },
    {
      key: "emailaddress",
      header: "Email",
      cellClassName: "min-w-[200px]",
    },
    {
      key: "phonenumber",
      header: "Contact",
      cellClassName: "min-w-[180px] text-center",
      render: (row) => row.phonenumber || "N/A",
    },
    {
      key: "coursename",
      header: "Batch",
      cellClassName: "min-w-[180px] text-center",
      render: (row) => row.coursename || "N/A",
    },
    {
      key: "status",
      header: "Status",
      cellClassName: "min-w-[140px] text-center",
      render: (row) => (
        <Badge variant={getStatusBadgeVariant(row.status)} className='capitalize'>
          {formatStatusDisplay(row.status)}
        </Badge>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      align: "center",
      cellClassName: "min-w-[100px]",
      render: (row) => (
        <div className='flex items-center justify-center gap-2' data-action='menu'>
          <Button variant='outline' className='h-8 px-3' onClick={() => navigate(`/${row.contactid}`)}>
            <Notebook className='h-4 w-4 mr-1.5' />
            Notes
          </Button>
          {(userInfo?.role === "admin" || userInfo?.role === "editor") && (
            <ActionMenu
              data-action='menu'
              actions={[
                {
                  icon: <Pencil className='h-4 w-4' />,
                  label: "Edit",
                  onClick: () => navigate(`/edit/${row.contactid}`),
                  className: "text-blue-600",
                },
                ...(userInfo.role === "admin"
                  ? [
                      {
                        icon: <UserCog className='h-4 w-4' />,
                        label: "Status",
                        onClick: () => {
                          console.log("Update status for", row.contactid);
                        },
                        className: "text-amber-600",
                      },
                    ]
                  : []),
                {
                  icon: <Trash2 className='h-4 w-4' />,
                  label: "Delete",
                  onClick: () => {
                    console.log("Delete contact", row.contactid);
                  },
                  className: "text-red-600",
                },
              ]}
            />
          )}
        </div>
      ),
    },
  ];

  return (
    <div className='min-h-screen'>
      <div className='mx-auto p-4 md:p-8'>
        <TableHeader
          title='Contacts'
          subtitle='Manage contact information'
          searchQuery={params.searchTerm || ""}
          onSearchChange={handleSearchChange}
          searchPlaceholder='Enter name, email, or contact'
          additionalActions={
            ["admin", "editor"].includes(userInfo.role)
              ? [
                  {
                    icon: <UserPlus className='h-4 w-4' />,
                    label: "New Profile",
                    onClick: () => navigate("/registration"),
                  },
                ]
              : []
          }>
          <ContactFilters onFilterChange={handleFilterChange} activeFilters={activeFilters} courses={courses} />
        </TableHeader>

        <TableData
          columns={columns}
          data={contacts}
          pagination={pagination}
          loading={loading}
          selectedRows={selectedRows}
          onSelectRow={handleSelectRow}
          onSelectAll={handleSelectAll}
          onPageChange={async (page) => {
            await onPageChange(page);
          }}
          onRowsPerPageChange={async (limit) => {
            await onPageSizeChange(limit);
          }}
          idField='contactid'
          emptyMessage='No contacts found'
        />
      </div>
    </div>
  );
};

export default ContactsPage;
