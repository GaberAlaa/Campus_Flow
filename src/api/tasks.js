// Task requests; components never call Axios directly
import {api} from "./client";

const stamp = (data) => ({...data, updatedAt: new Date().toISOString()});

export const getTasks = () => api.get("/tasks").then((r) => r.data);
export const addTask = (task) => api.post("/tasks", stamp(task)).then((r) => r.data);
export const updateTask = (id, changes) => api.patch(`/tasks/${id}`, stamp(changes)).then((r) => r.data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);
