import { useState } from "react";

type Props = {
  onCreated: () => void;
};

export default function CreateDev({ onCreated }: Props) {
  const [nickname, setNickname] = useState("");
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [stack, setStack] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const response = await fetch("http://localhost:3000/devs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nickname,
          name,
          birth_date: birthDate,
          stack: stack
            ? stack.split(",").map((s) => s.trim())
            : null
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong.");
      } else {
        setMessage("Developer created successfully.");
        setNickname("");
        setName("");
        setBirthDate("");
        setStack("");
        onCreated();
      }
    } catch {
      setError("Server connection failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ marginBottom: "30px" }}>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Nickname"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
        />

        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
        />

        <input
          placeholder="Stack (comma separated)"
          value={stack}
          onChange={(e) => setStack(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create"}
        </button>
      </form>

      {message && (
        <p style={{ color: "#22c55e", marginTop: "10px" }}>
          {message}
        </p>
      )}

      {error && (
        <p style={{ color: "#ef4444", marginTop: "10px" }}>
          {error}
        </p>
      )}
    </div>
  );
}
