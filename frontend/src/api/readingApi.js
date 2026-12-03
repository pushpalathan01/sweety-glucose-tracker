import axiosInstance from "./axiosInstance";

export const getReadings = (page = 1, limit = 20) =>
  axiosInstance.get("/readings", { params: { page, limit } });
export const createReading = (payload) => axiosInstance.post("/readings", payload);
export const updateReading = (id, payload) => axiosInstance.put(`/readings/${id}`, payload);
export const deleteReading = (id) => axiosInstance.delete(`/readings/${id}`);