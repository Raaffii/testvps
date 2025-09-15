import api from "@/utils/api";
import { handleServiceError } from "@/utils/errorHandler";

const BASE_URL = "/api/v1/course";

export const fetchCourses = async (params = {}) => {
  try {
    const response = await api.get(BASE_URL, { params });
    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to fetch courses");
  }
};

export const fetchActiveCourses = async (params = {}) => {
  try {
    const response = await api.get(`${BASE_URL}/active`, { params });
    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to fetch active courses");
  }
};

export const fetchCourseById = async (courseId) => {
  try {
    const response = await api.get(`${BASE_URL}/${courseId}`);
    return response.data;
  } catch (error) {
    handleServiceError(error, `Failed to fetch course with ID ${courseId}`);
  }
};

export const addCourse = async (courseData) => {
  try {
    const response = await api.post(BASE_URL, courseData);
    return response.data;
  } catch (error) {
    handleServiceError(error, "Failed to add course");
  }
};

export const updateCourse = async (courseId, courseData) => {
  try {
    const response = await api.put(`${BASE_URL}/${courseId}`, courseData);
    return response.data;
  } catch (error) {
    handleServiceError(error, `Failed to update course with ID ${courseId}`);
  }
};

export const deleteCourse = async (courseId) => {
  try {
    const response = await api.delete(`${BASE_URL}/${courseId}`);
    return response.data;
  } catch (error) {
    handleServiceError(error, `Failed to delete course with ID ${courseId}`);
  }
};
