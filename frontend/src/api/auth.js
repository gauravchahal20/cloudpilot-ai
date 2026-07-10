import axiosInstance from "../utils/axios";

export async function login(email, password) {
  const form = new URLSearchParams();
  form.append("username", email);
  form.append("password", password);

  const response = await axiosInstance.post("/auth/login", form, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });
  return response.data;
}

export async function register(username, email, password) {
  const response = await axiosInstance.post("/auth/register", {
    username,
    email,
    password,
  });
  return response.data;
}

export async function getMe() {
  const response = await axiosInstance.get("/users/me");
  return response.data;
}
