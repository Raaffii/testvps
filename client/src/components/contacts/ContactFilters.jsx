import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Button } from "@/components/ui/button";
import { ChevronDown, Search } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { contactStatusOptions } from "@/utils/data";
import { Input } from "@/components/ui/input";

export const ContactFilters = ({
  onFilterChange,
  activeFilters = {},
  courses,
}) => {
  const [selectedCourse, setSelectedCourse] = useState(
    activeFilters.courseName || ""
  );
  const [selectedStatus, setSelectedStatus] = useState(
    activeFilters.status || ""
  );
  const [courseSearch, setCourseSearch] = useState("");
  const [statusSearch, setStatusSearch] = useState("");

  useEffect(() => {
    setSelectedCourse(activeFilters.courseName || "");
    setSelectedStatus(activeFilters.status || "");
  }, [activeFilters]);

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

  const handleReset = () => {
    setSelectedCourse("");
    setSelectedStatus("");
    setCourseSearch("");
    setStatusSearch("");
    onFilterChange({ course: "", status: "" });
  };

  const getCourseName = () => {
    if (!selectedCourse) return "Filter by Batch";
    const selectedCourseObj = courses.find(
      (course) => course.coursename === selectedCourse
    );
    return selectedCourseObj ? selectedCourseObj.coursename : "Filter by Batch";
  };

  const getStatusLabel = () => {
    if (!selectedStatus) return "Filter by Status";
    const selectedOption = contactStatusOptions.find(
      (option) => option.value === selectedStatus
    );
    return selectedOption ? selectedOption.label : "Filter by Status";
  };

  const filteredCourses = courses.filter((course) =>
    course.coursename.toLowerCase().includes(courseSearch.toLowerCase())
  );

  const filteredStatuses = contactStatusOptions.filter((status) =>
    status.label.toLowerCase().includes(statusSearch.toLowerCase())
  );

  const hasActiveFilters = selectedCourse || selectedStatus;

  return (
    <div className='flex flex-wrap gap-2 items-center'>
      {/* Course Filter */}
      <div className='w-full sm:w-auto'>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant='outline'
              role='combobox'
              className={`w-full justify-between ${
                selectedCourse ? "bg-blue-50 border-blue-200" : ""
              }`}>
              {getCourseName()}
              <ChevronDown className='ml-2 h-4 w-4 shrink-0 opacity-50' />
            </Button>
          </PopoverTrigger>
          <PopoverContent className='w-64 p-0 max-h-64 overflow-y-auto'>
            <div className='p-2 border-b'>
              <div className='relative'>
                <Search className='absolute left-2.5 top-2.5 h-6 w-4 text-muted-foreground' />
                <Input
                  placeholder='Search batches...'
                  className='pl-8'
                  value={courseSearch}
                  onChange={(e) => setCourseSearch(e.target.value)}
                />
              </div>
            </div>
            <div className='grid'>
              {filteredCourses.length > 0 ? (
                filteredCourses.map((course) => (
                  <Button
                    key={course.courseid}
                    variant={
                      selectedCourse === course.coursename
                        ? "secondary"
                        : "ghost"
                    }
                    className='justify-start font-normal'
                    onClick={() => handleCourseChange(course.coursename)}>
                    {course.coursename}
                  </Button>
                ))
              ) : (
                <div className='p-2 text-center text-sm text-muted-foreground'>
                  No batches found
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Status Filter */}
      <div className='w-full sm:w-auto'>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant='outline'
              role='combobox'
              className={`w-full justify-between ${
                selectedStatus ? "bg-blue-50 border-blue-200" : ""
              }`}>
              {getStatusLabel()}
              <ChevronDown className='ml-2 h-4 w-4 shrink-0 opacity-50' />
            </Button>
          </PopoverTrigger>
          <PopoverContent className='w-48 p-0 max-h-64 overflow-y-auto'>
            <div className='p-2 border-b'>
              <div className='relative'>
                <Search className='absolute left-2.5 top-2.5 h-6 w-4 text-muted-foreground' />
                <Input
                  placeholder='Search statuses...'
                  className='pl-8'
                  value={statusSearch}
                  onChange={(e) => setStatusSearch(e.target.value)}
                />
              </div>
            </div>
            <div className='grid'>
              {filteredStatuses.length > 0 ? (
                filteredStatuses.map((status) => (
                  <Button
                    key={status.value}
                    variant={
                      selectedStatus === status.value ? "secondary" : "ghost"
                    }
                    className='justify-start font-normal'
                    onClick={() => handleStatusChange(status.value)}>
                    {status.label}
                  </Button>
                ))
              ) : (
                <div className='p-2 text-center text-sm text-muted-foreground'>
                  No statuses found
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Reset Button */}
      {hasActiveFilters && (
        <Button
          variant='outline'
          onClick={handleReset}
          className='w-full sm:w-auto text-red-600 border-red-200 hover:bg-red-50'>
          Reset Filters
        </Button>
      )}
    </div>
  );
};

ContactFilters.propTypes = {
  onFilterChange: PropTypes.func.isRequired,
  activeFilters: PropTypes.shape({
    courseName: PropTypes.string,
    status: PropTypes.string,
  }),
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      courseid: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
        .isRequired,
      coursename: PropTypes.string.isRequired,
    })
  ).isRequired,
};
