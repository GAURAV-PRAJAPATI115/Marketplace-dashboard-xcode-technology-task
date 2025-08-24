"use client";

import React, { useState, useEffect, useCallback } from "react";

import { Product, ProductFilters, CategoryFilter, StatusFilter } from "@/types";
import { toast } from "sonner";
import PageHeader from "@/components/PageHeader";
import NavBar from "@/components/NavBar";
import BreadcrumbBar from "@/components/BreadcrumbBar";
import HeroSection from "@/components/HeroSection";
import ProductFiltersComponent from "@/components/ProductFiltersComponent";
import ProductTable from "@/components/ProductTable";
import Pagination from "@/components/Pagination";
import ClientCarousel from "@/components/ClientCarousel";
import Footer from "@/components/Footer";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter and pagination state
  const [filters, setFilters] = useState<ProductFilters>({
    page: 1,
    limit: 10,
    sortBy: "createdAt",
    sortOrder: "desc",
    category: "all",
    status: "all",
    search: "",
  });

  // Pagination meta
  const [paginationMeta, setPaginationMeta] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();

      Object.entries(filters).forEach(([key, value]) => {
        if (value !== "" && value !== undefined && value !== null) {
          queryParams.append(key, value.toString());
        }
      });

      const response = await fetch(`/api/products?${queryParams}`);
      const result = await response.json();

      if (result.success) {
        setProducts(result.data.products);
        setPaginationMeta(result.data.meta);
      } else {
        toast.error(result.message || "Failed to fetch products");
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  // Load products on filter changes
  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    filters.page,
    filters.category,
    filters.status,
    filters.search,
    filters.limit,
    filters.sortBy,
    filters.sortOrder,
  ]);

  // Filter handlers
  const handleSearchChange = useCallback((search: string) => {
    setFilters((prev) => ({ ...prev, search, page: 1 }));
  }, []);

  const handleCategoryChange = useCallback((category: CategoryFilter) => {
    setFilters((prev) => ({ ...prev, category, page: 1 }));
  }, []);

  const handleStatusChange = useCallback((status: StatusFilter) => {
    setFilters((prev) => ({ ...prev, status, page: 1 }));
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters((prev) => ({
      ...prev,
      search: "",
      category: "all",
      status: "all",
      page: 1,
    }));
  }, []);

  const handleSort = useCallback(
    (field: "name" | "price" | "stockQuantity" | "createdAt") => {
      setFilters((prev) => ({
        ...prev,
        sortBy: field,
        sortOrder:
          prev.sortBy === field && prev.sortOrder === "asc" ? "desc" : "asc",
        page: 1,
      }));
    },
    []
  );

  const handlePageChange = useCallback((page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  }, []);

  const handleLimitChange = useCallback((limit: number) => {
    setFilters((prev) => ({ ...prev, limit, page: 1 }));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader />
      <NavBar />
      <BreadcrumbBar />
      <HeroSection />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="xl:col-span-1">
            <ProductFiltersComponent
              search={filters.search}
              category={filters.category}
              status={filters.status}
              sortBy={filters.sortBy}
              sortOrder={filters.sortOrder}
              onSearchChange={handleSearchChange}
              onCategoryChange={handleCategoryChange}
              onStatusChange={handleStatusChange}
              onSortChange={handleSort}
              onClearFilters={handleClearFilters}
              loading={loading}
            />
          </div>

          {/* Main Content */}
          <div className="xl:col-span-3">
            <ProductTable
              products={products}
              loading={loading}
              limit={filters.limit}
            />
            <div className="mt-6">
              <Pagination
                meta={paginationMeta}
                onPageChange={handlePageChange}
                onLimitChange={handleLimitChange}
                loading={loading}
              />
            </div>
          </div>
        </div>
      </main>

      <ClientCarousel />
      <Footer />
    </div>
  );
}
