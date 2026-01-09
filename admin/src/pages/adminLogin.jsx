import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000",
});

export const adminLogin = async (email, password) => {
  const res = await API.post("/api/user/admin", {
    email,
    password,
  });
  return res.data;
};

export default API;
