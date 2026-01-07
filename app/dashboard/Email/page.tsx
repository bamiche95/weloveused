'use client';

import { useState, useEffect } from "react";
import { BASE_URL } from "../../config";

// ---------------- TYPES ----------------
interface EmailTemplate {
  id?: number;
  type: "new_order" | "cancelled_order" | "failed_transaction" | "completed_order";
  subject: string;
  body: string;
  is_active?: boolean;
}

const emailTypes = [
  { value: "new_order", label: "New Order" },
  { value: "cancelled_order", label: "Cancelled Order" },
  { value: "failed_transaction", label: "Failed Transaction" },
  { value: "completed_order", label: "Completed Order" },
  { value: "shipped_order", label: "Shipped Order" },

];

export default function EmailTemplatesPage() {
  const [templates, setTemplates] = useState<EmailTemplate[]>([]);
  const [editing, setEditing] = useState<EmailTemplate | null>(null);
  const [form, setForm] = useState<EmailTemplate>({
    type: "new_order",
    subject: "",
    body: "",
    is_active: true,
  });

  // Fetch templates
  const fetchTemplates = async () => {
    try {
      const res = await fetch(`${BASE_URL}api/admin/email-templates`);
      const data = await res.json();
      setTemplates(data.templates || []);
    } catch (err) {
      console.error("Failed to load templates", err);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  // Handle form changes
  const handleChange = (field: keyof EmailTemplate, value: any) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  // Save template (create or update)
  const handleSave = async () => {
    try {
      const url = editing
        ? `${BASE_URL}api/admin/email-templates/${editing.id}`
        : `${BASE_URL}api/admin/email-templates`;
      const method = editing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setForm({ type: "new_order", subject: "", body: "", is_active: true });
        setEditing(null);
        fetchTemplates();
      } else {
        const err = await res.json();
        console.error(err);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Edit template
  const handleEdit = (template: EmailTemplate) => {
    setEditing(template);
    setForm(template);
  };

  // Delete template
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this template?")) return;
    try {
      const res = await fetch(`${BASE_URL}api/admin/email-templates/${id}`, { method: "DELETE" });
      if (res.ok) fetchTemplates();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Email Templates</h1>

      {/* Template Form */}
      <div className="bg-white p-6 rounded-xl shadow-sm space-y-4">
        <h2 className="text-xl font-semibold">{editing ? "Edit Template" : "New Template"}</h2>

        <div>
          <label className="block font-medium mb-1">Type</label>
          <select
            className="w-full border p-2 rounded"
            value={form.type}
            onChange={(e) => handleChange("type", e.target.value)}
          >
            {emailTypes.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-medium mb-1">Subject</label>
          <input
            className="w-full border p-2 rounded"
            value={form.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Body (HTML allowed)</label>
          <textarea
            className="w-full border p-2 rounded h-40"
            value={form.body}
            onChange={(e) => handleChange("body", e.target.value)}
          />
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => handleChange("is_active", e.target.checked)}
            />
            Active
          </label>
          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Save
          </button>
          {editing && (
            <button
              onClick={() => { setEditing(null); setForm({ type: "new_order", subject: "", body: "", is_active: true }); }}
              className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* Template List */}
      <div className="space-y-4">
        {templates.map((t) => (
          <div key={t.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
            <div>
              <p className="font-semibold">{t.type}</p>
              <p className="text-gray-600">{t.subject}</p>
              <p className="text-gray-400 text-sm truncate">{t.body}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(t)} className="text-blue-500 hover:underline">Edit</button>
              <button onClick={() => t.id && handleDelete(t.id)} className="text-red-500 hover:underline">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
