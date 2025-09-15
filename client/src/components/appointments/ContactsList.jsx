import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useState } from "react";
import PropTypes from "prop-types";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { ContactListSkeleton } from "./ContactListSkeleton";
import { PatientListCard } from ".";

export const ContactsList = ({
  onFilterChange,
  contacts,
  pagination,
  onPageChange,
  onPageSizeChange,
  loading,
  error,
  onSearch,
  courses,
}) => {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const handleCourseChange = (value) => {
    const newCourse = value === selectedCourse ? "" : value;
    setSelectedCourse(newCourse);
    onFilterChange({ course: newCourse, status: selectedStatus });
  };

  const handleStatusChange = (value) => {
    const newStatus = value === selectedStatus ? "" : value;
    setSelectedStatus(newStatus);

    onFilterChange({ course: selectedCourse, status: newStatus });
  };

  const handleSearch = (e) => {
    const search = e.target.value;
    const words = e.target.value.length;

    let typingTimeout = null;
    if (words >= 3 || words == 0) {
      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }
      typingTimeout = setTimeout(() => {
        onSearch(search);
      }, 500);
    }
  };

  if (error) {
    toast.error(error);
  }

  return (
    <div className='bg-white rounded-lg shadow-md w-full max-w-md hover:shadow-lg transition-all duration-200 flex flex-col lg:col-span-1 col-span-2'>
      <header className='bg-primary p-1 rounded-t-xl'></header>

      <div className='bg-white p-3 sm:p-4 z-10 flex-1'>
        {/* Search and Filter Section */}
        <div className='mb-4 space-y-2 sm:space-y-0 sm:grid  sm:gap-2'>
          {/* Search Input */}
          <div className='sm:col-span-4'>
            {" "}
            <div className='relative'>
              <Search className='absolute left-2.5 top-1.5 h-6 w-4 text-muted-foreground' />
              <Input
                type='text'
                placeholder='Search Contact'
                className='pl-8'
                onChange={handleSearch}
                maxLength={50}
              />
            </div>{" "}
          </div>
          {/* Filter Select */}
          <div className='sm:col-span-2'>
            <Select onValueChange={(value) => handleStatusChange(value)}>
              <SelectTrigger className='w-full h-9 outline-none focus:outline-none focus:ring-0 text-sm sm:text-base'>
                <SelectValue
                  placeholder='Filter Status'
                  className='text-sm sm:text-base'
                />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value='ontreatment'>On Treatment</SelectItem>
                  <SelectItem value='graduated'>Graduated</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>{" "}
          </div>{" "}
          <div className='sm:col-span-2'>
            <Select onValueChange={(value) => handleCourseChange(value)}>
              <SelectTrigger className='w-full h-9 outline-none focus:outline-none focus:ring-0 text-sm sm:text-base'>
                <SelectValue
                  placeholder='Filter Batch'
                  className='text-sm sm:text-base'
                />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {courses.map((item, index) => (
                    <SelectItem key={index} value={item.coursedesc}>
                      {item.coursedesc}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>{" "}
          </div>
        </div>

        {/* Contact List */}
        <div className='space-y-2 z-10 relative min-h-[300px] sm:min-h-[400px]'>
          {loading ? (
            <ContactListSkeleton />
          ) : (
            <ul className='space-y-2'>
              {contacts.map((contact, index) => (
                <PatientListCard key={index} contact={contact} />
              ))}
              {contacts.length === 0 && !loading && (
                <div className='text-center py-8 text-gray-500'>
                  <p className='text-sm sm:text-base'>No contacts found</p>
                </div>
              )}
            </ul>
          )}
        </div>
      </div>

      {/* Footer with Pagination */}
      <footer className='bg-primary rounded-b-xl p-2 text-white flex flex-col sm:flex-row justify-between gap-2 text-xs'>
        {/* Pagination Controls */}
        <div className='flex items-center justify-center sm:justify-start'>
          <Button
            className='px-2 sm:px-3 py-1 rounded-md disabled:opacity-50 min-w-0'
            onClick={() => onPageChange(pagination.page - 1)}
            disabled={pagination.page === 1}
            size='sm'>
            <ChevronLeft size={14} className='sm:w-4 sm:h-4' />
          </Button>

          <Button
            onClick={() => onPageChange(2)}
            className='px-2 sm:px-3 py-1 rounded-md mx-1 min-w-0 text-xs sm:text-sm'
            size='sm'>
            {pagination.page} of {pagination.totalPage}
          </Button>

          <Button
            className='px-2 sm:px-3 py-1 rounded-md disabled:opacity-50 min-w-0'
            onClick={() => onPageChange(pagination.page + 1)}
            disabled={pagination.page === pagination.totalPage}
            size='sm'>
            <ChevronRight size={14} className='sm:w-4 sm:h-4' />
          </Button>
        </div>

        {/* Page Size Selector */}
        <div className='flex justify-center sm:justify-end'>
          <Select
            onValueChange={(value) => onPageSizeChange(Number(value))}
            defaultValue='5'>
            <SelectTrigger className='w-16 sm:w-[80px] text-xs'>
              <SelectValue placeholder='5' />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value='5'>5</SelectItem>
                <SelectItem value='10'>10</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </footer>
    </div>
  );
};

ContactsList.propTypes = {
  onFilterChange: PropTypes.func.isRequired,
  onPageChange: PropTypes.func.isRequired,
  onPageSizeChange: PropTypes.func.isRequired,
  loading: PropTypes.bool,
  error: PropTypes.string,
  courses: PropTypes.array.isRequired,
  contacts: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
    })
  ).isRequired,
  pagination: PropTypes.object,
  onSearch: PropTypes.func,
};
