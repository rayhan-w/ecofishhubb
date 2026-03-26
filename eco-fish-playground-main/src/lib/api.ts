const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Get token from localStorage
const getToken = () => localStorage.getItem("authToken");

// API request wrapper
const apiRequest = async (
  endpoint: string,
  options: RequestInit = {}
) => {
  const token = getToken();
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || `API error: ${response.status}`);
  }

  return response.json();
};

// Auth API
export const authAPI = {
  signup: (email: string, password: string, role: string = 'user') =>
    apiRequest("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ email, password, role }),
    }),
  signin: (email: string, password: string) =>
    apiRequest("/auth/signin", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
};

// Team Members API
export const teamMembersAPI = {
  getAll: () => apiRequest("/team-members"),
  create: (data: any) =>
    apiRequest("/team-members", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiRequest(`/team-members/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiRequest(`/team-members/${id}`, {
      method: "DELETE",
    }),
};

// Publications API
export const publicationsAPI = {
  getAll: () => apiRequest("/publications"),
  create: (data: any) =>
    apiRequest("/publications", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiRequest(`/publications/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiRequest(`/publications/${id}`, {
      method: "DELETE",
    }),
};

// Publication Stats API
export const publicationStatsAPI = {
  getAll: () => apiRequest("/publication-stats"),
  create: (data: any) =>
    apiRequest("/publication-stats", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiRequest(`/publication-stats/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiRequest(`/publication-stats/${id}`, {
      method: "DELETE",
    }),
};

// Research Projects API
export const researchProjectsAPI = {
  getAll: () => apiRequest("/research-projects"),
  create: (data: any) =>
    apiRequest("/research-projects", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiRequest(`/research-projects/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiRequest(`/research-projects/${id}`, {
      method: "DELETE",
    }),
};

// Alumni API
export const alumniAPI = {
  getAll: () => apiRequest("/alumni"),
  create: (data: any) =>
    apiRequest("/alumni", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiRequest(`/alumni/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiRequest(`/alumni/${id}`, {
      method: "DELETE",
    }),
};

// Collaborators API
export const collaboratorsAPI = {
  getAll: () => apiRequest("/collaborators"),
  create: (data: any) =>
    apiRequest("/collaborators", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: any) =>
    apiRequest(`/collaborators/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    apiRequest(`/collaborators/${id}`, {
      method: "DELETE",
    }),
};
