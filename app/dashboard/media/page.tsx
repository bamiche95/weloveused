"use client";
import { useEffect, useState, ChangeEvent } from "react";
import { BASE_URL } from "@/app/config";
interface Media {
  id: number;
  url: string;
  type: "image" | "video";
}

interface Props {
  productId: number;
}

export default function DashboardProductMediaPage({ productId }: Props) {
  const [media, setMedia] = useState<Media[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Fetch media
  const fetchMedia = async () => {
    try {
      const res = await fetch(`${BASE_URL}admin/products/${productId}/media`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setMedia(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, [productId]);

  // Handle file selection
  const handleFilesChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setFiles(Array.from(e.target.files));
  };

  // Handle upload
  const handleUpload = async () => {
    if (!files.length) return alert("Select files to upload");
    setLoading(true);
    try {
      const formData = new FormData();
      files.forEach(f => formData.append("files", f));
      const res = await fetch(`${BASE_URL}admin/products/${productId}/media/upload`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      if (!res.ok) throw new Error("Upload failed");
      setFiles([]);
      fetchMedia();
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  // Handle delete
  const handleDelete = async (id: number) => {
    if (!confirm("Delete this media?")) return;
    try {
      const res = await fetch(`${BASE_URL}admin/products/media/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Delete failed");
      fetchMedia();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Product Media</h1>

      <div className="mb-6 flex gap-2 items-center flex-wrap">
        <input type="file" multiple onChange={handleFilesChange} className="border p-2 rounded" />
        <button
          onClick={handleUpload}
          className="bg-blue-600 text-white p-2 rounded disabled:opacity-50"
          disabled={loading || !files.length}
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {media.map(m => (
          <div key={m.id} className="border p-2 flex flex-col items-center">
            {m.type === "image" ? (
              <img src={m.url} alt="media" className="w-full h-40 object-cover mb-2" />
            ) : (
              <video src={m.url} controls className="w-full h-40 mb-2" />
            )}
            <button onClick={() => handleDelete(m.id)} className="bg-red-600 text-white p-1 rounded">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
