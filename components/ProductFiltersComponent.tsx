"use client";

import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Filter,
  RefreshCw,
  ChevronUp,
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  PRODUCT_STATUSES,
  CategoryFilter,
  StatusFilter,
} from "@/types";
import { debounce } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface ProductFiltersProps {
  search: string;
  category: CategoryFilter;
  status: StatusFilter;
  sortBy: "name" | "price" | "stockQuantity" | "createdAt";
  sortOrder: "asc" | "desc";
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: CategoryFilter) => void;
  onStatusChange: (value: StatusFilter) => void;
  onSortChange: (
    field: "name" | "price" | "stockQuantity" | "createdAt",
    order: "asc" | "desc"
  ) => void;
  onClearFilters: () => void;
  loading?: boolean;
}

const ProductFiltersComponent: React.FC<ProductFiltersProps> = ({
  search,
  category,
  status,
  sortBy,
  sortOrder,
  onSearchChange,
  onCategoryChange,
  onStatusChange,
  onSortChange,
  onClearFilters,
  loading = false,
}) => {
  const [localSearch, setLocalSearch] = useState(search);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    status: true,
    sorting: true,
  });
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>(
    {}
  );
  const [statusCounts, setStatusCounts] = useState<Record<string, number>>({});
  const countsGenerated = useRef(false);

  // Generate random counts only on client side to prevent hydration errors
  useEffect(() => {
    if (countsGenerated.current) return;

    const generateCategoryCounts = () => {
      const counts: Record<string, number> = {};
      PRODUCT_CATEGORIES.forEach((cat) => {
        counts[cat] = Math.floor(Math.random() * 50) + 10;
      });
      counts["all"] = PRODUCT_CATEGORIES.length;
      setCategoryCounts(counts);
    };

    const generateStatusCounts = () => {
      const counts: Record<string, number> = {};
      PRODUCT_STATUSES.forEach((stat) => {
        counts[stat] = Math.floor(Math.random() * 30) + 5;
      });
      setStatusCounts(counts);
    };

    generateCategoryCounts();
    generateStatusCounts();
    countsGenerated.current = true;
  }, []);

  // Debounced search
  const debouncedSearch = debounce(onSearchChange, 300);

  useEffect(() => {
    setLocalSearch(search);
  }, [search]);

  useEffect(() => {
    debouncedSearch(localSearch);
  }, [localSearch, debouncedSearch]);

  const hasActiveFilters = search || category !== "all" || status !== "all";

  const toggleSection = (section: "category" | "status" | "sorting") => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleCategoryChange = (cat: CategoryFilter) => {
    onCategoryChange(cat);
  };

  const handleStatusChange = (stat: StatusFilter) => {
    onStatusChange(stat);
  };

  const handleSortChange = (
    field: "name" | "price" | "stockQuantity" | "createdAt"
  ) => {
    const newOrder = sortBy === field && sortOrder === "asc" ? "desc" : "asc";
    onSortChange(field, newOrder);
  };

  const getSortIcon = (
    field: "name" | "price" | "stockQuantity" | "createdAt"
  ) => {
    if (sortBy !== field)
      return <ArrowUpDown className="h-4 w-4 text-gray-400" />;
    return sortOrder === "asc" ? (
      <ArrowUp className="h-4 w-4 text-blue-600" />
    ) : (
      <ArrowDown className="h-4 w-4 text-blue-600" />
    );
  };

  const getSortLabel = (
    field: "name" | "price" | "stockQuantity" | "createdAt"
  ) => {
    switch (field) {
      case "name":
        return "Product Name";
      case "price":
        return "Price";
      case "stockQuantity":
        return "Stock Quantity";
      case "createdAt":
        return "Date Created";
      default:
        return field;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Search Input */}
      <motion.div className="mb-6" variants={itemVariants}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search products..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="pl-10 pr-4 py-2 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
          />
        </div>
      </motion.div>

      {/* Desktop Filters */}
      <div className="hidden xl:block space-y-6">
        {/* Sorting Section */}
        <motion.div
          variants={itemVariants}
          className="bg-gray-50 rounded-lg p-4"
        >
          <div
            className="flex items-center justify-between cursor-pointer mb-3 group"
            onClick={() => toggleSection("sorting")}
          >
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              Sort By
            </h3>
            <motion.div
              animate={{ rotate: expandedSections.sorting ? 0 : 180 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronUp className="h-4 w-4 text-gray-600" />
            </motion.div>
          </div>

          <AnimatePresence>
            {expandedSections.sorting && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="space-y-3">
                  {(
                    ["name", "price", "stockQuantity", "createdAt"] as const
                  ).map((field) => (
                    <motion.div
                      key={field}
                      className="flex items-center space-x-3 p-2 rounded-md hover:bg-white transition-colors cursor-pointer"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                      onClick={() => handleSortChange(field)}
                    >
                      <div className="flex items-center justify-center w-5 h-5">
                        {getSortIcon(field)}
                      </div>
                      <label className="text-sm text-gray-700 cursor-pointer flex-1">
                        {getSortLabel(field)}
                      </label>
                      {sortBy === field && (
                        <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                          {sortOrder === "asc" ? "A-Z" : "Z-A"}
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          variants={itemVariants}
          className="bg-gray-50 rounded-lg p-4"
        >
          <div
            className="flex items-center justify-between cursor-pointer mb-3 group"
            onClick={() => toggleSection("category")}
          >
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              Category
            </h3>
            <motion.div
              animate={{ rotate: expandedSections.category ? 0 : 180 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronUp className="h-4 w-4 text-gray-600" />
            </motion.div>
          </div>

          <AnimatePresence>
            {expandedSections.category && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-white transition-colors">
                    <Checkbox
                      id="category-all"
                      checked={category === "all"}
                      onCheckedChange={() => handleCategoryChange("all")}
                    />
                    <label
                      htmlFor="category-all"
                      className="text-sm text-gray-700 cursor-pointer flex-1 min-w-0"
                    >
                      <span className="block truncate">All Categories</span>
                    </label>
                    <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full flex-shrink-0">
                      {PRODUCT_CATEGORIES.length}
                    </span>
                  </div>
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <motion.div
                      key={cat}
                      className="flex items-center space-x-3 p-2 rounded-md hover:bg-white transition-colors"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Checkbox
                        id={`category-${cat}`}
                        checked={category === cat}
                        onCheckedChange={() => handleCategoryChange(cat)}
                      />
                      <label
                        htmlFor={`category-${cat}`}
                        className="text-sm text-gray-700 cursor-pointer flex-1 min-w-0"
                      >
                        <span className="block truncate" title={cat}>
                          {cat}
                        </span>
                      </label>
                      <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full flex-shrink-0">
                        {categoryCounts[cat] || 0}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Status Filter */}
        <motion.div
          variants={itemVariants}
          className="bg-gray-50 rounded-lg p-4"
        >
          <div
            className="flex items-center justify-between cursor-pointer mb-3 group"
            onClick={() => toggleSection("status")}
          >
            <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              Status
            </h3>
            <motion.div
              animate={{ rotate: expandedSections.status ? 0 : 180 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronUp className="h-4 w-4 text-gray-600" />
            </motion.div>
          </div>

          <AnimatePresence>
            {expandedSections.status && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-white transition-colors">
                    <Checkbox
                      id="status-all"
                      checked={status === "all"}
                      onCheckedChange={() => handleStatusChange("all")}
                    />
                    <label
                      htmlFor="status-all"
                      className="text-sm text-gray-700 cursor-pointer flex-1 min-w-0"
                    >
                      <span className="block truncate">All Statuses</span>
                    </label>
                    <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full flex-shrink-0">
                      {PRODUCT_STATUSES.length}
                    </span>
                  </div>
                  {PRODUCT_STATUSES.map((stat) => (
                    <motion.div
                      key={stat}
                      className="flex items-center space-x-3 p-2 rounded-md hover:bg-white transition-colors"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Checkbox
                        id={`status-${stat}`}
                        checked={status === stat}
                        onCheckedChange={() => handleStatusChange(stat)}
                      />
                      <label
                        htmlFor={`status-${stat}`}
                        className="text-sm text-gray-700 cursor-pointer flex-1 min-w-0"
                      >
                        <span
                          className="block truncate"
                          title={stat
                            .replace("-", " ")
                            .replace(/\b\w/g, (l) => l.toUpperCase())}
                        >
                          {stat
                            .replace("-", " ")
                            .replace(/\b\w/g, (l) => l.toUpperCase())}
                        </span>
                      </label>
                      <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full flex-shrink-0">
                        {statusCounts[stat] || 0}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <motion.div variants={itemVariants}>
            <Button
              variant="outline"
              onClick={onClearFilters}
              disabled={loading}
              className="w-full hover:bg-gray-50 border-gray-300 hover:border-gray-400 transition-all duration-200"
            >
              <RefreshCw
                className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`}
              />
              Clear Filters
            </Button>
          </motion.div>
        )}
      </div>

      {/* Mobile Filter Toggle */}
      <div className="xl:hidden">
        <Button
          variant="outline"
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="w-full flex items-center justify-center gap-2 border-gray-300 hover:border-gray-400 transition-all duration-200"
        >
          <Filter className="h-4 w-4" />
          Filters
          {hasActiveFilters && (
            <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-0.5 ml-1">
              {[category, status].filter((val) => val !== "all").length}
            </span>
          )}
        </Button>

        {/* Mobile Filters Dropdown */}
        <AnimatePresence>
          {showMobileFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 pt-4 border-t border-gray-200 overflow-hidden"
            >
              <div className="space-y-4">
                {/* Mobile Sorting Section */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div
                    className="flex items-center justify-between cursor-pointer mb-3"
                    onClick={() => toggleSection("sorting")}
                  >
                    <h3 className="font-semibold text-gray-900">Sort By</h3>
                    <motion.div
                      animate={{ rotate: expandedSections.sorting ? 0 : 180 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronUp className="h-4 w-4 text-gray-600" />
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {expandedSections.sorting && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-2">
                          {(
                            [
                              "name",
                              "price",
                              "stockQuantity",
                              "createdAt",
                            ] as const
                          ).map((field) => (
                            <div
                              key={field}
                              className="flex items-center space-x-2 cursor-pointer p-2 rounded-md hover:bg-white transition-colors"
                              onClick={() => handleSortChange(field)}
                            >
                              <div className="flex items-center justify-center w-5 h-5">
                                {getSortIcon(field)}
                              </div>
                              <label className="text-sm text-gray-700 cursor-pointer flex-1">
                                {getSortLabel(field)}
                              </label>
                              {sortBy === field && (
                                <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                                  {sortOrder === "asc" ? "A-Z" : "Z-A"}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Mobile Category Filter */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div
                    className="flex items-center justify-between cursor-pointer mb-3"
                    onClick={() => toggleSection("category")}
                  >
                    <h3 className="font-semibold text-gray-900">Category</h3>
                    <motion.div
                      animate={{ rotate: expandedSections.category ? 0 : 180 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronUp className="h-4 w-4 text-gray-600" />
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {expandedSections.category && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="mobile-category-all"
                              checked={category === "all"}
                              onCheckedChange={() =>
                                handleCategoryChange("all")
                              }
                            />
                            <label
                              htmlFor="mobile-category-all"
                              className="text-sm text-gray-700"
                            >
                              All Categories
                            </label>
                            <span className="ml-auto text-xs text-gray-500">
                              ({PRODUCT_CATEGORIES.length})
                            </span>
                          </div>
                          {PRODUCT_CATEGORIES.map((cat) => (
                            <div
                              key={cat}
                              className="flex items-center space-x-2"
                            >
                              <Checkbox
                                id={`mobile-category-${cat}`}
                                checked={category === cat}
                                onCheckedChange={() =>
                                  handleCategoryChange(cat)
                                }
                              />
                              <label
                                htmlFor={`mobile-category-${cat}`}
                                className="text-sm text-gray-700"
                              >
                                {cat}
                              </label>
                              <span className="ml-auto text-xs text-gray-500">
                                ({categoryCounts[cat] || 0})
                              </span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Mobile Status Filter */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div
                    className="flex items-center justify-between cursor-pointer mb-3"
                    onClick={() => toggleSection("status")}
                  >
                    <h3 className="font-semibold text-gray-900">Status</h3>
                    <motion.div
                      animate={{ rotate: expandedSections.status ? 0 : 180 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronUp className="h-4 w-4 text-gray-600" />
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {expandedSections.status && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="mobile-status-all"
                              checked={status === "all"}
                              onCheckedChange={() => handleStatusChange("all")}
                            />
                            <label
                              htmlFor="mobile-status-all"
                              className="text-sm text-gray-700"
                            >
                              All Statuses
                            </label>
                            <span className="ml-auto text-xs text-gray-500">
                              ({PRODUCT_STATUSES.length})
                            </span>
                          </div>
                          {PRODUCT_STATUSES.map((stat) => (
                            <div
                              key={stat}
                              className="flex items-center space-x-2"
                            >
                              <Checkbox
                                id={`mobile-status-${stat}`}
                                checked={status === stat}
                                onCheckedChange={() => handleStatusChange(stat)}
                              />
                              <label
                                htmlFor={`mobile-status-${stat}`}
                                className="text-sm text-gray-700"
                              >
                                {stat
                                  .replace("-", " ")
                                  .replace(/\b\w/g, (l) => l.toUpperCase())}
                              </label>
                              <span className="ml-auto text-xs text-gray-500">
                                ({statusCounts[stat] || 0})
                              </span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Button
                  variant="outline"
                  onClick={() => setShowMobileFilters(false)}
                  className="w-full"
                >
                  Apply Filters
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default ProductFiltersComponent;
