"use client";
import { useEffect, useState } from "react";
import { BASE_URL } from "@/app/config";
interface Size {
  id: number;
  name: string;
  description: string | null;
}

export default function DashboardSizesPage() {
  const [sizes, setSizes] = useState<Size[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");
  const [editingDescription, setEditingDescription] = useState("");

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const fetchSizes = async () => {
    try {
      const res = await fetch(`${BASE_URL}admin/sizes`, {
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setSizes(data);
    } catch (err) {
      console.error("Failed to fetch sizes", err);
    }
  };

  useEffect(() => {
    fetchSizes();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return alert("Name is required");

    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}admin/sizes`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name, description }),
      });
      if (!res.ok) throw new Error("Failed to add size");
      setName("");
      setDescription("");
      fetchSizes();
    } catch (err) {
      console.error(err);
      alert("Failed to add size");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this size?")) return;
    try {
      const res = await fetch(`${BASE_URL}admin/sizes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete size");
      fetchSizes();
    } catch (err) {
      console.error(err);
      alert("Failed to delete size");
    }
  };

  const startEdit = (s: Size) => {
    setEditingId(s.id);
    setEditingName(s.name);
    setEditingDescription(s.description || "");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingName("");
    setEditingDescription("");
  };

  const saveEdit = async () => {
    if (!editingId) return;
    try {
      const res = await fetch(`${BASE_URL}admin/sizes/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name: editingName, description: editingDescription }),
      });
      if (!res.ok) throw new Error("Failed to update size");
      cancelEdit();
      fetchSizes();
    } catch (err) {
      console.error(err);
      alert("Failed to update size");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Product Sizes</h1>

      <form onSubmit={handleAdd} className="flex gap-2 flex-wrap items-center mb-6">
        <input
          type="text"
          placeholder="Size Name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Description (optional)"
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
        {sizes.map(s => (
          <div key={s.id} className="flex justify-between items-center mb-2 border-b pb-1">
            {editingId === s.id ? (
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
                  <strong>{s.name}</strong> {s.description && <span>({s.description})</span>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(s)} className="text-blue-600 hover:underline">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(s.id)} className="text-red-600 hover:underline">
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
