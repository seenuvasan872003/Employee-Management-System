const BASE_URL = "http://localhost:5000/api";

export const createEmployee = async (data) => {
  const res = await fetch(`${BASE_URL}/employees`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    throw new Error("Failed to create employee");
  }

  return res.json();
};

export const getAllEmployees = async () => {
  const res = await fetch(`${BASE_URL}/employees`);

  if (!res.ok) {
    throw new Error("Failed to fetch employees");
  }

  return res.json();
};