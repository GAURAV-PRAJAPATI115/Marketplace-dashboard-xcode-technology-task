"use client";

import React from "react";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Skeleton } from "./ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "./ui/badge";

interface ProductTableProps {
  products: Product[];
  loading: boolean;
  limit?: number;
}

const ProductTableSkeleton: React.FC<{ limit: number }> = ({ limit }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
    {Array.from({ length: limit }).map((_, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: i * 0.1 }}
        className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200"
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
          <Skeleton className="h-full w-full" />
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Product Name */}
          <div className="min-h-[2.5rem]">
            <Skeleton className="h-4 w-3/4 mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </div>

          {/* Product Details */}
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-600">UNPC:</span>
              <Skeleton className="h-4 w-24" />
            </div>

            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-600">Category:</span>
              <Skeleton className="h-5 w-20 rounded-full" />
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-3" />

          {/* Action Button */}
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
      </motion.div>
    ))}
  </div>
);

const ProductCard = ({
  product,
  index,
}: {
  product: Product;
  index: number;
}) => {
  const handleInquiry = () => {
    console.log(`Inquiry sent for product: ${product.name} (${product.id})`);
    // Add your inquiry logic here
  };

  interface ImageErrorEvent
    extends React.SyntheticEvent<HTMLImageElement, Event> {
    target: EventTarget & HTMLImageElement;
  }

  const handleImageError = (e: ImageErrorEvent) => {
    e.target.src =
      "https://via.placeholder.com/300x200/f3f4f6/9ca3af?text=No+Image";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-200";
      case "out-of-stock":
        return "bg-red-100 text-red-800 border-red-200";
      case "inactive":
        return "bg-gray-100 text-gray-800 border-gray-200";
      default:
        return "bg-blue-100 text-blue-800 border-blue-200";
    }
  };

  return (
    <motion.div
      className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200 hover:scale-[1.02]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
        <Image
          src={product.images}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          alt={product.name}
          fill
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />

        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <Badge
            variant="secondary"
            className={`${getStatusColor(
              product.status
            )} border text-xs font-medium`}
          >
            {product.status.replace("-", " ")}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Product Name */}
        <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 min-h-[2.5rem] group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>

        {/* Product Details */}
        <div className="space-y-2 text-xs text-gray-600">
          <div className="flex items-center justify-between">
            <span className="font-medium">UNPC:</span>
            <span className="font-mono bg-gray-100 px-2 py-1 rounded text-xs">
              {product.id}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-medium">Category:</span>
            <Badge variant="outline" className="text-xs font-medium">
              {product.category}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-medium">Price:</span>
            <span className="font-semibold text-green-600">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-medium">Stock:</span>
            <span
              className={`font-medium ${
                product.stockQuantity > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {product.stockQuantity > 0
                ? `${product.stockQuantity} units`
                : "Out of stock"}
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-3" />

        {/* Action Button */}
        <Button
          className="w-full text-sm py-2.5 bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
          onClick={handleInquiry}
          disabled={product.status === "inactive"}
        >
          {product.status === "inactive" ? "Unavailable" : "Send Inquiry"}
        </Button>
      </div>
    </motion.div>
  );
};

const ProductTable = ({ products, loading, limit }: ProductTableProps) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Product Catalog
        </h1>
        <p className="text-gray-600 text-lg">
          Discover our comprehensive range of industrial products
        </p>
      </motion.div>

      {loading && <ProductTableSkeleton limit={limit ?? 12} />}

      {/* Responsive Grid */}
      {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
          <AnimatePresence>
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Empty State */}
      {products.length === 0 && (
        <motion.div
          className="text-center py-16"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-gray-400 text-6xl mb-4">📦</div>
          <div className="text-gray-500 text-xl mb-2 font-medium">
            No products found
          </div>
          <div className="text-gray-400 text-base">
            Try adjusting your filters or check back later for new products
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ProductTable;
