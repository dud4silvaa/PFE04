import axios from "axios";

export const api = axios.create({
  baseURL: "https://receitasapi-b-2025.vercel.app",
  timeout: 10000,
});

// Endpoints
export const getReceitas   = () => api.get("/receitas");
export const createReceita = (nova) => api.post("/receitas", nova);
export const updateReceita = (id, dados) => api.put(`/receitas/${id}`, dados);
export const deleteReceita = (id) => api.delete(`/receitas/${id}`);
