# Marketplace Dashboard

A modern, responsive marketplace dashboard built with Next.js 15, React 19, and TypeScript. This application provides a comprehensive interface for managing and displaying marketplace products with advanced filtering, sorting, and pagination capabilities.

## 🚀 Features

- **Product Management**: Display, filter, and manage marketplace products
- **Advanced Filtering**: Filter by category, status, and search terms
- **Sorting & Pagination**: Sort products by name, price, stock quantity, or creation date
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Modern UI Components**: Built with Radix UI primitives and custom components
- **Real-time Search**: Instant search functionality with debounced input
- **Client Carousel**: Showcase featured clients and partners
- **Breadcrumb Navigation**: Clear navigation hierarchy
- **Toast Notifications**: User feedback with Sonner toast system

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Date Handling**: date-fns
- **Carousel**: Embla Carousel
- **Notifications**: Sonner
- **Fonts**: Inter & Roboto Mono (Google Fonts)

## 📁 Project Structure

```
marketplace-dashboard-xcode-techhnology/
├── app/                          # Next.js app directory
│   ├── api/                     # API routes
│   │   └── products/           # Product API endpoints
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Main page component
├── components/                  # React components
│   ├── ui/                     # Reusable UI components
│   ├── BreadcrumbBar.tsx      # Navigation breadcrumbs
│   ├── ClientCarousel.tsx      # Client showcase carousel
│   ├── Footer.tsx              # Footer component
│   ├── HeroSection.tsx         # Hero section
│   ├── NavBar.tsx              # Navigation bar
│   ├── PageHeader.tsx          # Page header
│   ├── Pagination.tsx          # Pagination component
│   ├── ProductFiltersComponent.tsx # Product filters
│   └── ProductTable.tsx        # Product data table
├── lib/                        # Utility functions
│   ├── mock-data.ts           # Mock data for development
│   └── utils.ts               # Helper functions
├── types/                      # TypeScript type definitions
│   └── index.ts               # Main type definitions
└── public/                     # Static assets
    └── images/                 # Image files
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd marketplace-dashboard-xcode-techhnology
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

## 📖 Usage

### Product Management

The dashboard provides a comprehensive interface for managing marketplace products:

- **View Products**: Browse all products in a paginated table
- **Filter Products**: Use category, status, and search filters
- **Sort Products**: Sort by name, price, stock quantity, or creation date
- **Pagination**: Navigate through large product catalogs

### Filtering Options

- **Category**: Safety Equipment, Industrial Tools, Construction Materials, etc.
- **Status**: Active, Out of Stock, Inactive
- **Search**: Text-based search across product names and descriptions
- **Sorting**: Ascending/descending order for various fields

## 🔌 API Documentation

### Base URL

```
http://localhost:3000/api
```

### Authentication

Currently, the API doesn't require authentication. In production, you should implement proper authentication mechanisms.

### Response Format

All API responses follow a consistent format:

```json
{
  "data": <response_data>,
  "success": boolean,
  "message": "optional_message"
}
```

### Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

### API Endpoints

#### 1. Products Collection (`/api/products`)

##### GET `/api/products`

Fetch products with advanced filtering, sorting, and pagination.

**Query Parameters:**

- `page` (number, default: 1) - Page number for pagination
- `limit` (number, default: 10, max: 100) - Items per page
- `category` (string, default: "all") - Filter by product category
- `status` (string, default: "all") - Filter by product status
- `search` (string, default: "") - Search in name, vendor, and description
- `sortBy` (string, default: "createdAt") - Sort field: "name", "price", "stockQuantity", "createdAt"
- `sortOrder` (string, default: "desc") - Sort direction: "asc" or "desc"

**Available Categories:**

- Safety Equipment
- Industrial Tools
- Construction Materials
- Personal Protective Equipment
- Electrical Components
- Welding Supplies
- Hardware
- Maintenance Supplies

**Available Statuses:**

- active
- out-of-stock
- inactive

**Example Request:**

```bash
GET /api/products?page=1&limit=20&category=Safety Equipment&status=active&sortBy=price&sortOrder=asc
```

**Response:**

```json
{
  "data": {
    "products": [
      {
        "id": "product-123",
        "name": "Safety Helmet",
        "price": 45.99,
        "stockQuantity": 150,
        "category": "Safety Equipment",
        "status": "active",
        "description": "High-quality safety helmet for construction sites",
        "images": "helmet-image.jpg",
        "vendor": "SafetyPro Inc",
        "createdAt": "2024-01-15T10:30:00Z",
        "updatedAt": "2024-01-15T10:30:00Z"
      }
    ],
    "meta": {
      "currentPage": 1,
      "totalPages": 5,
      "totalItems": 100,
      "itemsPerPage": 20,
      "hasNextPage": true,
      "hasPreviousPage": false
    }
  },
  "success": true
}
```

##### POST `/api/products`

Create a new product.

**Request Body:**

```json
{
  "name": "Product Name",
  "price": 99.99,
  "stockQuantity": 50,
  "category": "Safety Equipment",
  "status": "active",
  "description": "Product description",
  "images": "image-url.jpg",
  "vendor": "Vendor Name"
}
```

**Required Fields:**

- `name` - Product name
- `price` - Product price (number)
- `vendor` - Vendor/supplier name

**Response:**

```json
{
  "data": {
    "id": "product-1705312200000",
    "name": "Product Name",
    "price": 99.99,
    "stockQuantity": 50,
    "category": "Safety Equipment",
    "status": "active",
    "description": "Product description",
    "images": "image-url.jpg",
    "vendor": "Vendor Name",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "success": true,
  "message": "Product created successfully"
}
```

#### 2. Individual Product (`/api/products/[id]`)

##### GET `/api/products/[id]`

Retrieve a specific product by ID.

**Path Parameters:**

- `id` (string) - Product unique identifier

**Example Request:**

```bash
GET /api/products/product-123
```

**Response:**

```json
{
  "data": {
    "id": "product-123",
    "name": "Safety Helmet",
    "price": 45.99,
    "stockQuantity": 150,
    "category": "Safety Equipment",
    "status": "active",
    "description": "High-quality safety helmet for construction sites",
    "images": "helmet-image.jpg",
    "vendor": "SafetyPro Inc",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "success": true
}
```

##### PUT `/api/products/[id]`

Update an existing product.

**Path Parameters:**

- `id` (string) - Product unique identifier

**Request Body:**

```json
{
  "name": "Updated Product Name",
  "price": 89.99,
  "stockQuantity": 75,
  "status": "active"
}
```

**Response:**

```json
{
  "data": {
    "id": "product-123",
    "name": "Updated Product Name",
    "price": 89.99,
    "stockQuantity": 75,
    "category": "Safety Equipment",
    "status": "active",
    "description": "High-quality safety helmet for construction sites",
    "images": "helmet-image.jpg",
    "vendor": "SafetyPro Inc",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "success": true,
  "message": "Product updated successfully"
}
```

##### DELETE `/api/products/[id]`

Delete a product.

**Path Parameters:**

- `id` (string) - Product unique identifier

**Response:**

```json
{
  "data": {
    "id": "product-123",
    "name": "Safety Helmet",
    "price": 45.99,
    "stockQuantity": 150,
    "category": "Safety Equipment",
    "status": "active",
    "description": "High-quality safety helmet for construction sites",
    "images": "helmet-image.jpg",
    "vendor": "SafetyPro Inc",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "success": true,
  "message": "Product deleted successfully"
}
```

### Data Models

#### Product Interface

```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  stockQuantity: number;
  category: string;
  status: "active" | "out-of-stock" | "inactive";
  description: string;
  images: string;
  vendor: string;
  createdAt: string;
  updatedAt: string;
}
```

#### Pagination Meta Interface

```typescript
interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
```

#### Product Filters Interface

```typescript
interface ProductFilters {
  category: CategoryFilter;
  status: StatusFilter;
  search: string;
  sortBy: "name" | "price" | "stockQuantity" | "createdAt";
  sortOrder: "asc" | "desc";
  page: number;
  limit: number;
}
```

### Usage Examples

#### JavaScript/TypeScript

```typescript
// Fetch products with filters
const fetchProducts = async (filters) => {
  const queryParams = new URLSearchParams(filters);
  const response = await fetch(`/api/products?${queryParams}`);
  const result = await response.json();

  if (result.success) {
    return result.data;
  } else {
    throw new Error(result.message);
  }
};

// Create a new product
const createProduct = async (productData) => {
  const response = await fetch("/api/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });

  const result = await response.json();
  return result;
};
```

#### cURL Examples

```bash
# Get all products
curl -X GET "http://localhost:3000/api/products"

# Get products with filters
curl -X GET "http://localhost:3000/api/products?category=Safety Equipment&status=active&page=1&limit=20"

# Create a product
curl -X POST "http://localhost:3000/api/products" \
  -H "Content-Type: application/json" \
  -d '{"name":"New Product","price":99.99,"vendor":"Vendor Name"}'

# Update a product
curl -X PUT "http://localhost:3000/api/products/product-123" \
  -H "Content-Type: application/json" \
  -d '{"price":89.99}'

# Delete a product
curl -X DELETE "http://localhost:3000/api/products/product-123"
```

## 🎨 Customization

### Styling

The application uses Tailwind CSS for styling. You can customize the design by:

- Modifying `tailwind.config.js` for theme customization
- Updating component styles in individual component files
- Adding custom CSS in `app/globals.css`

### Components

All components are built with TypeScript and follow React best practices:

- Reusable UI components in `components/ui/`
- Custom business logic components in `components/`
- Type-safe props and state management

## 🚀 Deployment

### Build for Production

```bash
npm run build
# or
yarn build
```

### Start Production Server

```bash
npm start
# or
yarn start
```

### Environment Variables

Create a `.env.local` file for environment-specific configuration:

```env
NEXT_PUBLIC_API_URL=your_api_url_here
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

- Check the [Issues](issues) page for existing problems
- Create a new issue with detailed information
- Contact the development team

## 🔮 Roadmap

- [ ] User authentication and authorization
- [ ] Product CRUD operations
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Export functionality
- [ ] Real-time notifications
- [ ] Mobile app version

---

Built with ❤️ using Next.js, React, and TypeScript
