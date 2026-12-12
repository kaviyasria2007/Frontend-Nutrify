import api from "./api";

export async function loginRequest(credentials) {
  const { data } = await api.post("/api/users/login", credentials);
  return data;
}

export async function registerRequest(details) {
  const { data } = await api.post("/api/users/register", details);
  return data;
}
