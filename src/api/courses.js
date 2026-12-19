import { api } from "./client";

export const getCourses = () => api.get("/courses").then((r) => r.data);
export const addCourse = (course) => api.post("/courses", course).then((r) => r.data);
export const updateCourse = (id, changes) => api.patch(`/courses/${id}`, changes).then((r) => r.data);
export const deleteCourse = (id) => api.delete(`/courses/${id}`);
