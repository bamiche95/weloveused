"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { BASE_URL } from "../config";
import ProductCard from "../components/ProductCard";


export default function ProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("category");
const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState("");

  // Filters
  const [conditions, setConditions] = useState([]);
  const [condition, setCondition] = useState(searchParams.get("condition") || "");

  const [colours, setColours] = useState([]);
  const [colour, setColour] = useState(searchParams.get("colour") || "");

  const [materials, setMaterials] = useState([]);
  const [material, setMaterial] = useState(searchParams.get("material") || "");

  const [sort, setSort] = useState(searchParams.get("sort") || "newest");

  // Pagination
  const [page, setPage] = useState(Number(searchParams.get("page") || 1));
  const [totalPages, setTotalPages] = useState(1);

  // Mobile filter drawer
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
const clearFilters = () => {
  setCondition("");
  setColour("");
  setMaterial("");
  setSort("newest");
  setPage(1);
};

  // Fetch category name
  useEffect(() => {
    if (!categoryId) return;

    fetch(`${BASE_URL}api/categories/${categoryId}`)
      .then((res) => res.json())
      .then((data) => setCategoryName(data.category.name))
      .catch(console.error);
  }, [categoryId]);

  // Load filter options
  useEffect(() => {
    fetch(`${BASE_URL}admin/conditions`).then(r => r.json()).then(setConditions);
    fetch(`${BASE_URL}admin/colours`).then(r => r.json()).then(setColours);
    fetch(`${BASE_URL}admin/materials`).then(r => r.json()).then(setMaterials);
  }, []);

  // Sync filters → URL
  useEffect(() => {
    const q = new URLSearchParams();

    if (condition) q.set("condition", condition);
    if (colour) q.set("colour", colour);
    if (material) q.set("material", material);
    if (sort) q.set("sort", sort);
    q.set("page", page.toString());
    q.set("category", categoryId || "");

    router.replace(`/products?${q.toString()}`);
  }, [condition, colour, material, sort, page, categoryId]);

  // Fetch products
useEffect(() => {
  if (!categoryId) return;

  const q = new URLSearchParams();
  if (condition) q.set("condition", condition);
  if (colour) q.set("colour", colour);
  if (material) q.set("material", material);
  q.set("category", categoryId);
  q.set("page", page.toString());
  if (sort) q.set("sort", sort);

  setLoading(true);
  fetch(`${BASE_URL}api/products/by-category/${categoryId}?${q.toString()}`)
    .then(res => res.json())
    .then(data => {
      setProducts(data.products || []);
      setTotalPages(data.totalPages || 1);
    })
    .finally(() => setLoading(false));

}, [categoryId, condition, colour, material, page, sort]);


  // Reusable filters component
  const Filters = () => (
    <div className="space-y-6">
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
  );

  return (
    <>
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-4 gap-6">

      {/* Desktop Filters */}
      <div className="hidden md:block border rounded-lg p-4 space-y-6 h-fit sticky top-20">
        <div className="flex justify-between items-center">
  <h3 className="text-xl font-semibold">Filters</h3>
  <button
    className="text-sm text-blue-600 hover:underline"
    onClick={clearFilters}
  >
    Clear
  </button>
</div>

        <Filters />
      </div>

      {/* Products Column */}
      <div className="col-span-3">

        {/* Mobile Filters Button */}
        <div className="md:hidden flex justify-end mb-4">
          <button
            className="px-4 py-2 border rounded"
            onClick={() => setMobileFiltersOpen(true)}
          >
            Filters
          </button>
        </div>

        {/* Sorting */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">{categoryName || "Products"}</h1>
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((p: any, i: number) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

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

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
          <div className="bg-white w-3/4 max-w-xs p-4 overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Filters</h3>
              <button onClick={() => setMobileFiltersOpen(false)}>✕</button>
            </div>
            <Filters />
            <button
              className="mt-6 w-full bg-blue-600 text-white py-2 rounded"
              onClick={() => setMobileFiltersOpen(false)}
            >
              Apply Filters
            </button>
            <button
    className="mt-6 w-full bg-gray-600 text-white py-2 rounded"
    onClick={clearFilters}
  >
    Clear
  </button>
          </div>
        </div>
      )}

    </div>
    </>
  );
}
