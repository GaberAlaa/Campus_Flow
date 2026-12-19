// Course requests (GET, POST, PUT, DELETE)
import {api} from "./client";

export const getCourses = () => api.get("/courses").then((r) => r.data);
export const addCourse = (course) => api.post("/courses", course).then((r) => r.data);
export const updateCourse = (id, course) => api.put(`/courses/${id}`, course).then((r) => r.data);
export const deleteCourse = (id) => api.delete(`/courses/${id}`);
