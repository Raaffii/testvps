import { useState } from "react";
import PropTypes from "prop-types";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export const CourseFilters = ({
  courses,
  clinics = [],
  onFilterChange,
  showClinicFilter = false,
}) => {
  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedClinic, setSelectedClinic] = useState("");

  const handleCourseChange = (courseName) => {
    setSelectedCourse(courseName);
    onFilterChange({ course: courseName, clinic: selectedClinic });
  };

  const handleClinicChange = (clinicName) => {
    setSelectedClinic(clinicName);
    onFilterChange({ course: selectedCourse, clinic: clinicName });
  };

  const handleReset = () => {
    setSelectedCourse("");
    setSelectedClinic("");
    onFilterChange({ course: "", clinic: "" });
  };

  const getCourseName = () => {
    return selectedCourse || "Filter by Batch";
  };

  const getClinicName = () => {
    return selectedClinic || "Filter by Clinic";
  };

  const hasActiveFilters = selectedCourse !== "" || selectedClinic !== "";

  return (
    <>
      {/* Course Filter */}
      <div className="w-full sm:w-auto py-2 sm:py-0">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              className="w-full justify-between"
            >
              {getCourseName()}
              <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-48 p-0 max-h-64 overflow-y-auto">
            <div className="grid">
              {courses.map((course) => (
                <Button
                  key={course.courseid}
                  variant="ghost"
                  className="justify-start font-normal"
                  onClick={() => handleCourseChange(course.coursename)}
                >
                  {course.coursename}
                </Button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Clinic Filter - Only show if showClinicFilter is true */}
      {showClinicFilter && (
        <div className="w-full sm:w-auto py-2 sm:py-0">
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                className="w-full justify-between"
              >
                {getClinicName()}
                <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-48 p-0 max-h-64 overflow-y-auto">
              <div className="grid">
                {clinics.map((clinic) => (
                  <Button
                    key={clinic.clinicid}
                    variant="ghost"
                    className="justify-start font-normal"
                    onClick={() => handleClinicChange(clinic.clinicname)}
                  >
                    {clinic.clinicname}
                  </Button>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </div>
      )}

      {/* Reset Button */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          onClick={handleReset}
          className="w-full sm:w-auto"
        >
          Reset Filters
        </Button>
      )}
    </>
  );
};

CourseFilters.propTypes = {
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      courseid: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
        .isRequired,
      coursename: PropTypes.string.isRequired,
    })
  ).isRequired,
  clinics: PropTypes.arrayOf(
    PropTypes.shape({
      clinicid: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
        .isRequired,
      clinicname: PropTypes.string.isRequired,
    })
  ),
  onFilterChange: PropTypes.func.isRequired,
  showClinicFilter: PropTypes.bool,
};
