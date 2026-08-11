import client from "./client";

export const getMembers = () => client.get("/members");
export const getMember = (id) => client.get(`/members/${id}`);
export const createMember = (payload) => client.post("/members", payload);
export const updateMember = (id, payload) => client.put(`/members/${id}`, payload);
export const deleteMember = (id) => client.delete(`/members/${id}`);
