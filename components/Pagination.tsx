"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { PaginationMeta } from "@/types";
import { motion, AnimatePresence } from "framer-motion";

interface PaginationProps {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  loading?: boolean;
}

const Pagination: React.FC<PaginationProps> = ({
  meta,
  onPageChange,
  onLimitChange,
  loading = false,
}) => {
  const {
    currentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    hasNextPage,
    hasPreviousPage,
  } = meta;

  // Calculate visible page numbers
  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push("...", totalPages);
    } else if (totalPages > 1) {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const visiblePages = getVisiblePages();
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  if (totalItems === 0) {
    return null;
  }

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-sm border border-gray-100 px-6 py-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Results Info */}
        <motion.div 
          className="flex items-center justify-between sm:justify-start"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="text-sm text-gray-700">
            Showing <span className="font-semibold text-gray-900">{startItem}</span> to{" "}
            <span className="font-semibold text-gray-900">{endItem}</span> of{" "}
            <span className="font-semibold text-gray-900">{totalItems}</span> results
          </div>

          {/* Items per page - Mobile */}
          <div className="sm:hidden ml-4">
            <Select
              value={itemsPerPage.toString()}
              onValueChange={(value) => onLimitChange(Number(value))}
            >
              <SelectTrigger className="w-20 h-8 text-sm border-gray-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="100">100</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Items per page - Desktop */}
          <motion.div 
            className="hidden sm:flex items-center gap-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <span className="text-sm text-gray-700">Show</span>
            <Select
              value={itemsPerPage.toString()}
              onValueChange={(value) => onLimitChange(Number(value))}
            >
              <SelectTrigger className="w-20 h-8 text-sm border-gray-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="100">100</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm text-gray-700">per page</span>
          </motion.div>

          {/* Pagination Controls */}
          <motion.nav 
            className="flex items-center gap-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* First Page */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(1)}
                disabled={!hasPreviousPage || loading}
                className="hidden sm:flex border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              >
                <ChevronsLeft className="h-4 w-4" />
              </Button>
            </motion.div>

            {/* Previous Page */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={!hasPreviousPage || loading}
                className="border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="sr-only sm:not-sr-only ml-1">Previous</span>
              </Button>
            </motion.div>

            {/* Page Numbers */}
            <div className="hidden sm:flex items-center gap-1">
              <AnimatePresence mode="wait">
                {visiblePages.map((page, index) => (
                  <React.Fragment key={`${page}-${index}`}>
                    {page === "..." ? (
                      <motion.span 
                        key={`dots-${index}`}
                        className="px-2 py-1 text-gray-500"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        ...
                      </motion.span>
                    ) : (
                      <motion.div
                        key={page}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Button
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          onClick={() => onPageChange(page as number)}
                          disabled={loading}
                          className={`min-w-[32px] ${
                            currentPage === page 
                              ? "bg-blue-600 hover:bg-blue-700" 
                              : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          {page}
                        </Button>
                      </motion.div>
                    )}
                  </React.Fragment>
                ))}
              </AnimatePresence>
            </div>

            {/* Current page indicator - Mobile */}
            <motion.div 
              className="sm:hidden px-3 py-1 text-sm font-medium text-gray-900 bg-gray-100 rounded-md"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              {currentPage} / {totalPages}
            </motion.div>

            {/* Next Page */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={!hasNextPage || loading}
                className="border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              >
                <span className="sr-only sm:not-sr-only mr-1">Next</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </motion.div>

            {/* Last Page */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(totalPages)}
                disabled={!hasNextPage || loading}
                className="hidden sm:flex border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              >
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </motion.nav>
        </div>
      </div>
    </motion.div>
  );
};

export default Pagination;
