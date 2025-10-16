// src/services/auth.js
export async function register(email, password) {
  const res = await fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (res.ok && data.token) {
    localStorage.setItem("token", data.token);
  }

  return data;
}

export async function login(email, password, remember) {
  const res = await fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (res.ok && data.token) {
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem("token", data.token);
  }

  return data;
}

export async function validateInput(email, password) {
  const res = await fetch("http://localhost:5000/api/auth/validate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}
export async function validateEmailInput(email) {
  const res = await fetch("http://localhost:5000/api/auth/validate-email", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  return res.json();
}

export async function validatePasswordInput(password) {
  const res = await fetch("http://localhost:5000/api/auth/validate-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  return res.json();
}