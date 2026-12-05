import { apiClient } from "./apiClient.js";

/** Calls to the /api/graduates endpoints. */
export const graduateService = {
  getAll: () => apiClient.get("/graduates"),
  getById: (graduateId) => apiClient.get(`/graduates/${graduateId}`),
  create: (graduate) => apiClient.post("/graduates", graduate),
  update: (graduateId, graduate) => apiClient.put(`/graduates/${graduateId}`, graduate),
  delete: (graduateId) => apiClient.delete(`/graduates/${graduateId}`),
};
