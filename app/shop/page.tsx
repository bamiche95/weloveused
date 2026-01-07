"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { BASE_URL } from "../config";
import ProductCard from "../components/ProductCard";

export default function ShopPage() {
  const router = useRouter();
  const params = useSearchParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState(
    params.get("categories")?.split(",") || []
  );

  const [minPrice, setMinPrice] = useState(params.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(params.get("maxPrice") || "");

  const [conditions, setConditions] = useState([]);
  const [condition, setCondition] = useState(params.get("condition") || "");

  const [colours, setColours] = useState([]);
  const [colour, setColour] = useState(params.get("colour") || "");

  const [materials, setMaterials] = useState([]);
  const [material, setMaterial] = useState(params.get("material") || "");

  const [sort, setSort] = useState(params.get("sort") || "newest");

  // Pagination
  const [page, setPage] = useState(Number(params.get("page") || 1));
  const [totalPages, setTotalPages] = useState(1);

  // Load filter option lists
  useEffect(() => {
    fetch(`${BASE_URL}api/navigation`)
      .then(res => res.json())
      .then(data => setCategories(data.items || []));

    fetch(`${BASE_URL}admin/conditions`).then(r => r.json()).then(setConditions);
    fetch(`${BASE_URL}admin/colours`).then(r => r.json()).then(setColours);
    fetch(`${BASE_URL}admin/materials`).then(r => r.json()).then(setMaterials);
  }, []);

  // Sync filters → URL
  useEffect(() => {
    const q = new URLSearchParams();

    if (selectedCategories.length)
      q.set("categories", selectedCategories.join(","));

    if (minPrice) q.set("minPrice", minPrice);
    if (maxPrice) q.set("maxPrice", maxPrice);
    if (condition) q.set("condition", condition);
    if (colour) q.set("colour", colour);
    if (material) q.set("material", material);
    if (sort) q.set("sort", sort);

    q.set("page", page.toString());

    router.replace(`/shop?${q.toString()}`);
  }, [
    selectedCategories,
    minPrice,
    maxPrice,
    condition,
    colour,
    material,
    sort,
    page
  ]);

  // Fetch products
  useEffect(() => {
    setLoading(true);

    fetch(`${BASE_URL}api/shopproducts?` + params.toString())
      .then(res => res.json())
      .then(data => {
        setProducts(data.products || []);
        setTotalPages(data.totalPages || 1);
      })
      .finally(() => setLoading(false));
  }, [params]);

  // Toggle category selection
  const toggleCategory = (id: string) => {
    setSelectedCategories(prev =>
      prev.includes(id)
        ? prev.filter(c => c !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-4 gap-6">

      {/* Left filters */}
      <div className="hidden md:block border rounded-lg p-4 space-y-6 h-fit sticky top-20">
        <h3 className="text-xl font-semibold">Filters</h3>

        {/* Categories (multi-select checkboxes) */}
        <div>
          <label className="font-medium">Categories</label>
          <div className="space-y-2 mt-2 max-h-60 overflow-y-auto">
            {categories.map((cat: any) => (
              <label key={cat.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(String(cat.id))}
                  onChange={() => toggleCategory(String(cat.id))}
                />
                {cat.name}
              </label>
            ))}
          </div>
        </div>

        {/* Price */}
        <div>
          <label className="font-medium">Price</label>
          <div className="flex gap-2 mt-2">
            <input
              type="number"
              placeholder="Min"
              className="border p-2 w-full rounded"
              value={minPrice}
              onChange={e => setMinPrice(e.target.value)}
            />
            <input
              type="number"
              placeholder="Max"
              className="border p-2 w-full rounded"
              value={maxPrice}
              onChange={e => setMaxPrice(e.target.value)}
            />
          </div>
        </div>

        {/* Condition */}
        <div>
          <label className="font-medium">Condition</label>
          <select
            className="w-full border p-2 rounded mt-2"
            value={condition}
            onChange={e => setCondition(e.target.value)}
          >
            <option value="">All</option>
            {conditions.map((c: any) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Colour */}
        <div>
          <label className="font-medium">Colour</label>
          <select
            className="w-full border p-2 rounded mt-2"
            value={colour}
            onChange={e => setColour(e.target.value)}
          >
            <option value="">All</option>
            {colours.map((c: any) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Material */}
        <div>
          <label className="font-medium">Material</label>
          <select
            className="w-full border p-2 rounded mt-2"
            value={material}
            onChange={e => setMaterial(e.target.value)}
          >
            <option value="">All</option>
            {materials.map((m: any) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </div>

      </div>

      {/* Products */}
      <div className="col-span-3">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Shop</h1>

          {/* Sorting */}
          <select
            className="border p-2 rounded"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="price_low">Price: Low → High</option>
            <option value="price_high">Price: High → Low</option>
          </select>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 opacity-50">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="border rounded p-4 h-48 bg-gray-200 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((p: any, i: number) => (
               <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-center gap-4 mt-10">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            className="px-4 py-2 border rounded disabled:opacity-50"
            disabled={page === 1}
          >
            Prev
          </button>

          <span className="px-4 py-2 font-medium">
            Page {page} / {totalPages}
          </span>

          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            className="px-4 py-2 border rounded disabled:opacity-50"
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
