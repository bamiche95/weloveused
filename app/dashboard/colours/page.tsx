"use client";
import { useEffect, useState } from "react";
import { BASE_URL } from "@/app/config";
interface Colour {
  id: number;
  name: string;
  hex: string;
}

export default function DashboardColoursPage() {
  const [colours, setColours] = useState<Colour[]>([]);
  const [name, setName] = useState("");
  const [hex, setHex] = useState("#000000");
  const [loading, setLoading] = useState(false);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");
  const [editingHex, setEditingHex] = useState("#000000");

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const fetchColours = async () => {
    try {
      const res = await fetch(`${BASE_URL}admin/colours`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setColours(data);
    } catch (err) {
      console.error("Failed to fetch colours", err);
    }
  };

  useEffect(() => {
    fetchColours();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return alert("Name is required");

    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}admin/colours`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, hex }),
      });
      if (!res.ok) throw new Error("Failed to add colour");
      setName("");
      setHex("#000000");
      fetchColours();
    } catch (err) {
      console.error(err);
      alert("Failed to add colour");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this colour?")) return;
    try {
      const res = await fetch(`${BASE_URL}admin/colours/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete");
      fetchColours();
    } catch (err) {
      console.error(err);
      alert("Failed to delete colour");
    }
  };

  const startEdit = (c: Colour) => {
    setEditingId(c.id);
    setEditingName(c.name);
    setEditingHex(c.hex);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingName("");
    setEditingHex("#000000");
  };

  const saveEdit = async () => {
    if (!editingId) return;
    try {
      const res = await fetch(`${BASE_URL}admin/colours/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: editingName, hex: editingHex }),
      });
      if (!res.ok) throw new Error("Failed to update colour");
      cancelEdit();
      fetchColours();
    } catch (err) {
      console.error(err);
      alert("Failed to update colour");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Product Colours</h1>

      <form onSubmit={handleAdd} className="flex gap-2 flex-wrap items-center mb-6">
        <input
          type="text"
          placeholder="Colour Name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="p-2 border rounded"
        />
        <input
          type="color"
          value={hex}
          onChange={e => setHex(e.target.value)}
          className="p-1 rounded"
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
        {colours.map(c => (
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
                  type="color"
                  value={editingHex}
                  onChange={e => setEditingHex(e.target.value)}
                  className="p-1 rounded"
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
                <div className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 border rounded"
                    style={{ backgroundColor: c.hex }}
                  ></div>
                  <strong>{c.name}</strong>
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
