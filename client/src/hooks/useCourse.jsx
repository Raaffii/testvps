import { useState, useCallback } from "react";
import {
  fetchActiveCourses,
  fetchCourses,
  addCourse,
  updateCourse,
  deleteCourse,
} from "@/services/courseService";

export const useCourse = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Format course data consistently
  const formatCourseData = useCallback((rawCourses) => {
    return rawCourses.map((course) => ({
      ...course,
      id: course.courseid,
      courseid: course.courseid,
      coursename: course.coursedesc || "N/A",
    }));
  }, []);

  const fetchCoursesData = useCallback(
    async (activeOnly = true) => {
      try {
        setLoading(true);
        setError(null);

        const response = activeOnly
          ? await fetchActiveCourses()
          : await fetchCourses();

        if (!response || !response.data) {
          throw new Error("Invalid response format from API");
        }

        const formattedCourses = formatCourseData(response.data);
        setCourses(formattedCourses);

        return { success: true, data: formattedCourses };
      } catch (err) {
        console.error("Error fetching courses:", err);

        let errorMessage = "Failed to load courses";

        // Handle specific error types
        if (err.response?.status === 403) {
          errorMessage = "You don't have permission to view courses";
        } else if (err.response?.status === 404) {
          errorMessage = "Courses not found";
        } else if (err.response?.status >= 500) {
          errorMessage = "Server error occurred while loading courses";
        } else if (err.message) {
          errorMessage = err.message;
        }

        setError(errorMessage);
        setCourses([]);
        return { success: false, error: errorMessage };
      } finally {
        setLoading(false);
      }
    },
    [formatCourseData]
  );

  const refreshCourses = useCallback(
    async (activeOnly = true) => {
      return await fetchCoursesData(activeOnly);
    },
    [fetchCoursesData]
  );

  const createCourse = useCallback(async (courseData) => {
    try {
      setIsSubmitting(true);
      setError(null);

      const response = await addCourse(courseData);

      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error adding course:", err);

      let errorMessage = "Failed to add course";

      if (err.response?.status === 403) {
        errorMessage = "You don't have permission to add courses";
      } else if (err.response?.status === 400) {
        errorMessage = "Invalid course data provided";
      } else if (err.response?.status >= 500) {
        errorMessage = "Server error occurred while adding course";
      } else if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.message) {
        errorMessage = err.message;
      }

      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const editCourse = useCallback(async (courseId, courseData) => {
    if (!courseId) {
      console.error("No course ID provided");
      setError("No course ID provided");
      return { success: false, error: "No course ID provided" };
    }

    try {
      setIsSubmitting(true);
      setError(null);

      const response = await updateCourse(courseId, courseData);

      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error updating course:", err);

      let errorMessage = "Failed to update course";

      if (err.response?.status === 403) {
        errorMessage = "You don't have permission to update this course";
      } else if (err.response?.status === 404) {
        errorMessage = "Course not found";
      } else if (err.response?.status === 400) {
        errorMessage = "Invalid course data provided";
      } else if (err.response?.status >= 500) {
        errorMessage = "Server error occurred while updating course";
      } else if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.message) {
        errorMessage = err.message;
      }

      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const removeCourse = useCallback(async (courseId) => {
    if (!courseId) {
      console.error("No course ID provided");
      setError("No course ID provided");
      return { success: false, error: "No course ID provided" };
    }

    try {
      setIsSubmitting(true);
      setError(null);

      const response = await deleteCourse(courseId);

      return { success: true, data: response.data };
    } catch (err) {
      console.error("Error deleting course:", err);

      let errorMessage = "Failed to delete course";

      if (err.response?.status === 403) {
        errorMessage = "You don't have permission to delete this course";
      } else if (err.response?.status === 404) {
        errorMessage = "Course not found";
      } else if (err.response?.status === 409) {
        errorMessage = "Cannot delete course - it may be in use";
      } else if (err.response?.status >= 500) {
        errorMessage = "Server error occurred while deleting course";
      } else if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.message) {
        errorMessage = err.message;
      }

      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const clearCourses = () => {
    setCourses([]);
    setError(null);
    setLoading(false);
    setIsSubmitting(false);
  };

  return {
    courses,
    loading,
    error,
    isSubmitting,
    fetchCoursesData,
    refreshCourses,
    createCourse,
    editCourse,
    removeCourse,
    clearCourses,
  };
};
