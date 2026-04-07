const API_BASE_URL = "http://localhost:3001";

export async function getHello() {
  const res = await fetch(`${API_BASE_URL}/api/hello`);
  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }
  const response = await res.json(); // Fixed: no "await const"
  console.log("response", response);
  return response;
}
