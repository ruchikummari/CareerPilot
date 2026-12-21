import axios from "axios";
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 12000,
  withCredentials: true,
});
export function errorMessage(error) {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.code === "ECONNABORTED")
    return "The request timed out. Please retry.";
  if (!error?.response)
    return "Cannot reach the server. Check that the API is running.";
  return "Something went wrong. Please try again.";
}
export default api;
