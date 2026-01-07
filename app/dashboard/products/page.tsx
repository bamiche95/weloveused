"use client";

import { useEffect, useState } from "react";
import { BASE_URL } from "@/app/config";
export default function DashboardProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [conditions, setConditions] = useState<any[]>([]);
  const [colours, setColours] = useState<any[]>([]);
  const [materials, setMaterials] = useState<any[]>([]);
  const [sizes, setSizes] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("0");
  const [brand, setBrand] = useState("");

  const [categoryIds, setCategoryIds] = useState<number[]>([]);
  const [conditionId, setConditionId] = useState<number | null>(null);
  const [colourId, setColourId] = useState<number | null>(null);
  const [materialId, setMaterialId] = useState<number | null>(null);
  const [sizeId, setSizeId] = useState<number | null>(null);

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // -----------------------------
  // FETCH DATA
  // -----------------------------
  async function fetchAllData() {
    if (!token) return;

    const endpoints = [
      "/products",
      "/admin/categories",
      "/admin/conditions",
      "/admin/colours",
      "/admin/materials",
      "/admin/sizes"
    ];

    const [
      productsRes,
      categoriesRes,
      conditionsRes,
      coloursRes,
      materialsRes,
      sizesRes
    ] = await Promise.all(
      endpoints.map((path) =>
        fetch(`${BASE_URL}${path}`, {
          headers: { Authorization: `Bearer ${token}` },
        }).then((res) => res.json())
      )
    );

    setProducts(productsRes);
    setCategories(categoriesRes);
    setConditions(conditionsRes);
    setColours(coloursRes);
    setMaterials(materialsRes);
    setSizes(sizesRes);
  }

  useEffect(() => {
    fetchAllData();
  }, [token]);

  // -----------------------------
  // HANDLE PRODUCT CREATION
  // -----------------------------
  async function handleCreateProduct(e: any) {
    e.preventDefault();
    if (!token) return;

    const form = new FormData();
    form.append("name", name);
    form.append("description", description);
    form.append("price", price);
    form.append("stock", stock);
    form.append("brand", brand);

    if (conditionId) form.append("condition_id", String(conditionId));
    if (colourId) form.append("colour_id", String(colourId));
    if (materialId) form.append("material_id", String(materialId));
    if (sizeId) form.append("size_id", String(sizeId));

   categoryIds.forEach(id => form.append("category_id", String(id)));


    uploadedFiles.forEach((file) => form.append("media", file));

    const res = await fetch(`${BASE_URL}admin/products`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: form,

    });

    if (res.ok) {
      alert("Product created successfully!");
      setName("");
      setDescription("");
      setPrice("");
      setStock("0");
      setBrand("");
      setCategoryIds([]);
      setConditionId(null);
      setColourId(null);
      setMaterialId(null);
      setSizeId(null);
      setUploadedFiles([]);

      fetchAllData();
    } else {
      alert("Error creating product");
    }
  }

  // -----------------------------
  // HANDLE DELETE PRODUCT
  // -----------------------------
  async function deleteProduct(id: number) {
    if (!confirm("Delete this product?")) return;
    if (!token) return;

    await fetch(`${BASE_URL}admin/products/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchAllData();
  }

  return (
    <div className="p-6 space-y-10">

      <h1 className="text-3xl font-bold">Products</h1>

      {/* ------------------------- */}
      {/* CREATE PRODUCT FORM */}
      {/* ------------------------- */}
      <div className="bg-white p-6 rounded shadow max-w-3xl">
        <h2 className="text-xl font-semibold mb-4">Add New Product</h2>

        <form onSubmit={handleCreateProduct} className="space-y-4">
          
          <input
            type="text"
            placeholder="Product Name"
            className="w-full p-2 border rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <textarea
            placeholder="Description"
            className="w-full p-2 border rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              type="number"
              step="0.01"
              placeholder="Price"
              className="p-2 border rounded"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Stock"
              className="p-2 border rounded"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />
          </div>

          <input
            type="text"
            placeholder="Brand"
            className="w-full p-2 border rounded"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          />

          {/* Category Multi-select */}
          <div>
            <label className="font-medium">Categories</label>
            <select
              multiple
              className="w-full p-2 border rounded"
              value={categoryIds.map(String)}
              onChange={(e) =>
                setCategoryIds(Array.from(e.target.selectedOptions, (o) => Number(o.value)))
              }
            >
              {categories.map((c: any) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Condition */}
          <select
            className="w-full p-2 border rounded"
            value={conditionId || ""}
            onChange={(e) => setConditionId(Number(e.target.value))}
          >
            <option value="">Select Condition</option>
            {conditions.map((c: any) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Colour */}
          <select
            className="w-full p-2 border rounded"
            value={colourId || ""}
            onChange={(e) => setColourId(Number(e.target.value))}
          >
            <option value="">Select Colour</option>
            {colours.map((c: any) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Material */}
          <select
            className="w-full p-2 border rounded"
            value={materialId || ""}
            onChange={(e) => setMaterialId(Number(e.target.value))}
          >
            <option value="">Select Material</option>
            {materials.map((m: any) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>

          {/* Size */}
          <select
            className="w-full p-2 border rounded"
            value={sizeId || ""}
            onChange={(e) => setSizeId(Number(e.target.value))}
          >
            <option value="">Select Size</option>
            {sizes.map((s: any) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          {/* Media Upload */}
          <div>
            <label className="font-medium">Upload Photos</label>
            <input
              type="file"
              multiple
              className="w-full p-2 border rounded"
              onChange={(e) => {
                const files = Array.from(e.target.files || []);
                setUploadedFiles((prev) => [...prev, ...files]);
              }}
            />
            {uploadedFiles.length > 0 && (
              <p className="text-sm text-green-600 mt-1">
                {uploadedFiles.length} files selected
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
          >
            Create Product
          </button>
        </form>
      </div>

      {/* ------------------------- */}
      {/* PRODUCT LIST */}
      {/* ------------------------- */}
 <div className="bg-white p-6 rounded shadow">
  <h2 className="text-xl font-semibold mb-4">All Products</h2>

  {products.length === 0 && <p>No products yet.</p>}

  <div className="space-y-3">
    {products.map((p) => (
      <div
        key={p.id}
        className="p-4 border rounded flex justify-between items-center"
      >
        {/* LEFT SIDE: Product Info + Media */}
        <div className="flex items-center gap-4">

          {/* Media thumbnails */}
          <div className="flex gap-2">
            {p.media?.length > 0 ? (
              p.media.map((m: any) => (
                <img
                  key={m.id}
                  src={
                    m.url.startsWith("http")
                      ? m.url
                      : `${BASE_URL}${m.url}`
                  }
                  className="w-12 h-12 object-cover rounded border"
                />
              ))
            ) : (
              <div className="text-xs text-gray-400">No media</div>
            )}
          </div>

          {/* Product Text */}
          <div>
            <p className="font-semibold">{p.name}</p>
            <p className="text-sm text-gray-600">£{p.price}</p>
          </div>
        </div>

        {/* DELETE BUTTON */}
        <button
          onClick={() => deleteProduct(p.id)}
          className="text-red-600 hover:underline"
        >
          Delete
        </button>
      </div>
    ))}
  </div>
</div>


    </div>
  );
}
