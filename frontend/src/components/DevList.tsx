import { useEffect, useState } from "react";
import SearchDev from "./SearchDev";

type Developer = {
  id: string;
  nickname: string;
  name: string;
  birth_date: string;
  stack: string[];
};

export default function DevList({ refreshTrigger }: { refreshTrigger: number }) {
  const [devs, setDevs] = useState<Developer[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState<number>(0);
  const [isSearching, setIsSearching] = useState(false);

  async function fetchDevs(term?: string) {
    setLoading(true);

    try {
      const url = term
        ? `http://localhost:3000/devs?terms=${term}`
        : `http://localhost:3000/devs`;

      const response = await fetch(url);
      const data = await response.json();

      setDevs(data);

      if (!term) {
        const totalCount = response.headers.get("X-Total-Count");
        if (totalCount) {
          setTotal(Number(totalCount));
        }
        setIsSearching(false);
      } else {
        setIsSearching(true);
      }

    } catch (error) {
      console.error("Error fetching developers:", error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    const confirmDelete = window.confirm("Are you sure you want to delete this developer?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`http://localhost:3000/devs/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        alert("Error deleting developer.");
        return;
      }

      fetchDevs(); // Atualiza lista após apagar
    } catch (error) {
      console.error("Error deleting developer:", error);
    }
  }

  useEffect(() => {
    fetchDevs();
  }, [refreshTrigger]);

  return (
    <div>
      <SearchDev onSearch={fetchDevs} />

      {!isSearching && (
        <h3 style={{ marginTop: "20px" }}>
          Total developers: {total}
        </h3>
      )}

      {isSearching && (
        <h3 style={{ marginTop: "20px" }}>
          Results found: {devs.length}
        </h3>
      )}

      {loading && <p>Loading...</p>}

      {!loading && devs.length === 0 && (
        <p>No developers found.</p>
      )}

      {!loading &&
        devs.map((dev) => (
          <div key={dev.id} className="dev-card">
            <strong>{dev.nickname}</strong>
            <p><b>Name:</b> {dev.name}</p>
            <p><b>Birth date:</b> {new Date(dev.birth_date).toLocaleDateString()}</p>
            <p><b>Stack:</b> {dev.stack?.join(", ") || "—"}</p>

            <button
              onClick={() => handleDelete(dev.id)}
              style={{
                marginTop: "10px",
                backgroundColor: "#ff4d4f",
                color: "white",
                border: "none",
                padding: "6px 10px",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>
          </div>
        ))}
    </div>
  );
}
