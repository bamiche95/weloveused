"use client";
import { useEffect, useState } from "react";

interface Category {
  id: number;
  name: string;
  parent_id: number | null;
}

export default function DashboardCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [parentId, setParentId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");
  const [editingParentId, setEditingParentId] = useState<number | null>(null);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Fetch all categories
  const fetchCategories = async () => {
    try {
      const res = await fetch("https://weloveused.co.uk/admin/categories", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.error("Failed to fetch categories:", err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Add category / subcategory
  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return alert("Name is required");

    setLoading(true);
    try {
      const res = await fetch("https://weloveused.co.uk/admin/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, parent_id: parentId }),
      });

      if (!res.ok) throw new Error("Failed to add category");
      await res.json();

      setName("");
      setParentId(null);
      fetchCategories();
    } catch (err) {
      console.error(err);
      alert("Failed to add category");
    } finally {
      setLoading(false);
    }
  };

  // Delete category / subcategory
  const handleDeleteCategory = async (id: number) => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    try {
      const res = await fetch(`https://weloveused.co.uk/admin/categories/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to delete category");
      fetchCategories();
    } catch (err) {
      console.error(err);
      alert("Failed to delete category");
    }
  };

  // Start editing a category
  const startEditing = (category: Category) => {
    setEditingCategoryId(category.id);
    setEditingName(category.name);
    setEditingParentId(category.parent_id);
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingCategoryId(null);
    setEditingName("");
    setEditingParentId(null);
  };

  // Save edited category
  const saveEditing = async () => {
    if (!editingName) return alert("Name is required");
    if (!editingCategoryId) return;

    try {
      const res = await fetch(`https://weloveused.co.uk/admin/categories/${editingCategoryId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: editingName, parent_id: editingParentId }),
      });

      if (!res.ok) throw new Error("Failed to update category");
      cancelEditing();
      fetchCategories();
    } catch (err) {
      console.error(err);
      alert("Failed to update category");
    }
  };

  // Render categories with subcategories
  const renderCategories = () => {
    const topCategories = categories.filter(cat => !cat.parent_id);
    return topCategories.map(cat => (
      <div key={cat.id} className="mb-3 border-b pb-2">
        {editingCategoryId === cat.id ? (
          <div className="flex gap-2 items-center">
            <input
              type="text"
              value={editingName}
              onChange={e => setEditingName(e.target.value)}
              className="p-1 border rounded"
            />
            <select
              value={editingParentId ?? ""}
              onChange={e => setEditingParentId(e.target.value ? Number(e.target.value) : null)}
              className="p-1 border rounded"
            >
              <option value="">Parent Category (optional)</option>
              {categories
                .filter(c => !c.parent_id && c.id !== cat.id)
                .map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
            </select>
            <button onClick={saveEditing} className="bg-green-600 text-white p-1 rounded">
              Save
            </button>
            <button onClick={cancelEditing} className="bg-gray-500 text-white p-1 rounded">
              Cancel
            </button>
          </div>
        ) : (
          <div className="flex justify-between items-center">
            <strong>{cat.name}</strong>
            <div className="flex gap-2">
              <button onClick={() => startEditing(cat)} className="text-blue-600 hover:underline">
                Edit
              </button>
              <button
                onClick={() => handleDeleteCategory(cat.id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        )}

        <div className="ml-6">
          {categories
            .filter(sub => sub.parent_id === cat.id)
            .map(sub => (
              <div
                key={sub.id}
                className="flex justify-between items-center text-gray-700 ml-4"
              >
                {editingCategoryId === sub.id ? (
                  <div className="flex gap-2 items-center">
                    <input
                      type="text"
                      value={editingName}
                      onChange={e => setEditingName(e.target.value)}
                      className="p-1 border rounded"
                    />
                    <select
                      value={editingParentId ?? ""}
                      onChange={e => setEditingParentId(e.target.value ? Number(e.target.value) : null)}
                      className="p-1 border rounded"
                    >
                      <option value="">Parent Category (optional)</option>
                      {categories
                        .filter(c => !c.parent_id && c.id !== sub.id)
                        .map(c => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                    </select>
                    <button onClick={saveEditing} className="bg-green-600 text-white p-1 rounded">
                      Save
                    </button>
                    <button onClick={cancelEditing} className="bg-gray-500 text-white p-1 rounded">
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    {sub.name}
                    <div className="flex gap-2">
                      <button onClick={() => startEditing(sub)} className="text-blue-600 hover:underline">
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(sub.id)}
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
    ));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Product Categories</h1>

      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Add Category / Subcategory</h2>
        <form onSubmit={handleAddCategory} className="flex gap-2 flex-wrap items-center">
          <input
            type="text"
            placeholder="Category Name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="p-2 border rounded"
          />
          <select
            value={parentId ?? ""}
            onChange={e => setParentId(e.target.value ? Number(e.target.value) : null)}
            className="p-2 border rounded"
          >
            <option value="">Parent Category (optional)</option>
            {categories
              .filter(cat => !cat.parent_id)
              .map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
          </select>
          <button
            type="submit"
            className="bg-blue-600 text-white p-2 rounded disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "Adding..." : "Add"}
          </button>
        </form>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Existing Categories</h2>
        {renderCategories()}
      </div>
    </div>
  );
}
