import api from "./api";

export async function getFoods() {
  const { data } = await api.get("/api/foods/foods");
  return Array.isArray(data) ? data : [];
}

export async function searchFoods(term) {
  const { data } = await api.get(`/api/foods/foods/${encodeURIComponent(term)}`);
  return Array.isArray(data) ? data : [];
}

export async function addFood(food) {
  const { data } = await api.post("/api/foods/addnewFood", food);
  return data;
}

export async function getUsers() {
  throw new Error("The supplied backend does not expose an admin users-list endpoint.");
}
