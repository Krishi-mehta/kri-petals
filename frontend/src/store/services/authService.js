import axios from "axios";

const API_URL = "http://localhost:5000/api/auth/";

// LOGIN
const login = async (userData) => {
  const response = await axios.post(API_URL + "login", userData);

  if (response.data) {
    localStorage.setItem("user", JSON.stringify(response.data));
  }

  return response.data;
};

// SIGNUP
const signup = async (userData) => {
  const response = await axios.post(API_URL + "signup", userData);
  return response.data;
};

// LOGOUT
const logout = () => {
  localStorage.removeItem("user");
};

export default {
  login,
  signup,
  logout,
};
