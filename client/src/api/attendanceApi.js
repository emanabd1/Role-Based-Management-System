import client from "./client";

export const getAttendance = () => client.get("/attendance");
export const createAttendance = (payload) => client.post("/attendance", payload);
export const updateAttendance = (id, payload) =>
  client.put(`/attendance/${id}`, payload);
