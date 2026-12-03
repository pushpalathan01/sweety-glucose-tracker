import axiosInstance from "./axiosInstance";

export const getReports = (date) => axiosInstance.get("/reports", { params: { date } });