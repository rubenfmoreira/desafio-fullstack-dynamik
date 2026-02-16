const API_URL = "http://localhost:3000";

export async function fetchDevelopers() {
  const response = await fetch(`${API_URL}/devs`);
  return response.json();
}

export async function createDeveloper(data: any) {
  const response = await fetch(`${API_URL}/devs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  return response;
}

export async function searchDevelopers(term: string) {
  const response = await fetch(`${API_URL}/devs?terms=${term}`);
  return response.json();
}

export async function fetchDeveloperById(id: string) {
  const response = await fetch(`${API_URL}/devs/${id}`);
  return response.json();
}
