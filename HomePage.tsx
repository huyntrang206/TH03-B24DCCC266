import React, { useState, useMemo } from "react";
import type { Product } from "./product";
import { useProduct } from "./ProductContext";
import SearchBar from "./SearchBar";
import Pagination from "./Pagination";
import ProductCard from "./ProductCard";
import { Link, useNavigate } from "react-router-dom";

export default function HomePage() {
  const { products, deleteProduct } = useProduct();
  const navigate = useNavigate();

  // State lọc và phân trang
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const filtered = useMemo(() => {
    let list = products;

    if (query.trim()) {
      list = list.filter((p: Product) =>
        p.ten.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (category !== "Tất cả") {
      list = list.filter((p: Product) => p.danhMuc === category);
    }

    const min = Number(minPrice) || 0;
    const max = Number(maxPrice) || Infinity;
    list = list.filter((p: Product) => p.gia >= min && p.gia <= max);

    return list;
  }, [products, query, category, minPrice, maxPrice]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.max(1, Math.min(page, totalPages));
  const paged = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  const handleDelete = (id: number) => {
    const confirmed = window.confirm("Xóa sản phẩm?");
    if (!confirmed) return;
    deleteProduct(id);
  };

  const handleQueryChange = (v: string) => { setQuery(v); setPage(1); };
  const handleCategoryChange = (c: string) => { setCategory(c); setPage(1); };
  const handleMinPriceChange = (v: string) => { setMinPrice(v); setPage(1); };
  const handleMaxPriceChange = (v: string) => { setMaxPrice(v); setPage(1); };

  return (
    <div className="container mx-auto p-4">
      <div className="flex flex-col md:flex-row gap-4 mb-4 items-start md:items-center justify-between">
        <h1 className="text-2xl font-bold">Quản lý sản phẩm</h1>
        <Link
          to="/add"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          + Thêm sản phẩm
        </Link>
      </div>

      <SearchBar 
      searchTerm={query}
        onSearchChange={handleQueryChange}
        selectedCategory={category}
        onCategoryChange={handleCategoryChange}
         />

      
      <div className="grid md:grid-cols-3 gap-4 mt-4">
        {paged.length > 0 ? (
          paged.map((p: Product) => (
            <ProductCard key={p.id} product={p} onDelete={handleDelete} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 mt-4">
            Không có sản phẩm nào
          </p>
        )}
      </div>

      <Pagination
        total={filtered.length}
        perPage={perPage}
        current={safePage}
        onPage={setPage}
      />
    </div>
  );
}
