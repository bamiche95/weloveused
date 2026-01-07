"use client";
import { useEffect, useState } from "react";

interface Condition {
  id: number;
  name: string;
  description: string | null;
}

export default function DashboardConditionsPage() {
  const [conditions, setConditions] = useState<Condition[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");
  const [editingDescription, setEditingDescription] = useState("");

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const fetchConditions = async () => {
    try {
      const res = await fetch("https://weloveused.co.uk/admin/conditions", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setConditions(data);
    } catch (err) {
      console.error("Failed to fetch conditions", err);
    }
  };

  useEffect(() => {
    fetchConditions();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return alert("Name is required");

    setLoading(true);
    try {
      const res = await fetch("https://weloveused.co.uk/admin/conditions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, description }),
      });
      if (!res.ok) throw new Error("Failed to add condition");
      setName("");
      setDescription("");
      fetchConditions();
    } catch (err) {
      console.error(err);
      alert("Failed to add condition");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this condition?")) return;
    try {
      const res = await fetch(`https://weloveused.co.uk/admin/conditions/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete");
      fetchConditions();
    } catch (err) {
      console.error(err);
      alert("Failed to delete condition");
    }
  };

  const startEdit = (c: Condition) => {
    setEditingId(c.id);
    setEditingName(c.name);
    setEditingDescription(c.description || "");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingName("");
    setEditingDescription("");
  };

  const saveEdit = async () => {
    if (!editingId) return;
    try {
      const res = await fetch(`https://weloveused.co.uk/admin/conditions/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: editingName, description: editingDescription }),
      });
      if (!res.ok) throw new Error("Failed to update");
      cancelEdit();
      fetchConditions();
    } catch (err) {
      console.error(err);
      alert("Failed to update condition");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Product Conditions</h1>

      <form onSubmit={handleAdd} className="flex gap-2 flex-wrap items-center mb-6">
        <input
          type="text"
          placeholder="Condition Name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="p-2 border rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded disabled:opacity-50"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add"}
        </button>
      </form>

      <div>
        {conditions.map(c => (
          <div key={c.id} className="flex justify-between items-center mb-2 border-b pb-1">
            {editingId === c.id ? (
              <>
                <input
                  type="text"
                  value={editingName}
                  onChange={e => setEditingName(e.target.value)}
                  className="p-1 border rounded"
                />
                <input
                  type="text"
                  value={editingDescription}
                  onChange={e => setEditingDescription(e.target.value)}
                  className="p-1 border rounded"
                />
                <button onClick={saveEdit} className="bg-green-600 text-white p-1 rounded">
                  Save
                </button>
                <button onClick={cancelEdit} className="bg-gray-500 text-white p-1 rounded">
                  Cancel
                </button>
              </>
            ) : (
              <>
                <div>
                  <strong>{c.name}</strong>
                  {c.description && <p className="text-gray-700">{c.description}</p>}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(c)}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(c.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
