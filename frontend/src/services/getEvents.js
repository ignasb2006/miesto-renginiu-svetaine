export async function getEvents() {
  const res = await fetch("http://localhost:5000/api/events");
  return res.json();
}

export async function getPendingEvents() {
  const res = await fetch("http://localhost:5000/api/events/pending", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token") || sessionStorage.getItem("token")}`,
    },
  });
  return res.json();
}

export async function approveEvent(id) {
  const res = await fetch(`http://localhost:5000/api/events/approve/${id}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token") || sessionStorage.getItem("token")}`,
    },
  });
  return res.json();
}

export async function rejectEvent(id) {
  const res = await fetch(`http://localhost:5000/api/events/reject/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token") || sessionStorage.getItem("token")}`,
    },
  });

  return res.json();
}