import api from "./api";

export async function login(email, password) {
  const form = new URLSearchParams();

  form.append("username", email);
  form.append("password", password);

  const response = await api.post(
    "/auth/login",
    form,
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );

  return response.data;
}

export async function register(username, email, password) {
  const response = await api.post("/auth/register", {
    username,
    email,
    password,
  });
  return response.data;
}

export async function getMe() {
  const response = await api.get("/users/me");
  return response.data;
}

