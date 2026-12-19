import {api} from "./client";

export const getProfile = () => api.get("/profile").then((r) => r.data);
export const updateProfile = (changes) => api.patch("/profile", changes).then((r) => r.data);
