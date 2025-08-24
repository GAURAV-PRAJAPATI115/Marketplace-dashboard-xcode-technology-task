import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { HomeIcon, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const BreadcrumbBar = () => {
  const breadcrumbItems = [
    { label: "Home", href: "/", icon: HomeIcon },
    { label: "Products", href: "/products", icon: null },
  ];

  return (
    <motion.div 
      className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <Breadcrumb>
          <BreadcrumbList className="flex items-center space-x-2">
            {breadcrumbItems.map((item, index) => (
              <React.Fragment key={item.label}>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                >
                  <BreadcrumbItem>
                    <BreadcrumbLink 
                      href={item.href}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200 font-medium"
                    >
                      {item.icon && <item.icon className="h-4 w-4" />}
                      {item.label}
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                </motion.div>
                
                {index < breadcrumbItems.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                  >
                    <BreadcrumbSeparator>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </BreadcrumbSeparator>
                  </motion.div>
                )}
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </motion.div>
  );
};

export default BreadcrumbBar;
