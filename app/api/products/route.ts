import { NextRequest, NextResponse } from 'next/server'
import { mockProducts } from '@/lib/mock-data'
import { Product, ProductsResponse, ProductFilters, StatusFilter, CategoryFilter } from '@/types'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    
    // Extract query parameters
    const filters: ProductFilters = {
      page: parseInt(searchParams.get('page') || '1'),
      limit: parseInt(searchParams.get('limit') || '10'),
      category: searchParams.get('category') as CategoryFilter || 'all',
      status: searchParams.get('status') as StatusFilter || 'all',
      search: searchParams.get('search') || '',
      sortBy: (searchParams.get('sortBy') as 'name' | 'price' | 'stockQuantity' | 'createdAt') || 'createdAt',
      sortOrder: (searchParams.get('sortOrder') as 'asc' | 'desc') || 'desc',
    }

    // Validate pagination parameters
    if (filters.page! < 1) filters.page = 1
    if (filters.limit! < 1) filters.limit = 10
    if (filters.limit! > 100) filters.limit = 100

    let filteredProducts = [...mockProducts]

    // Apply filters
    if (filters.category && filters.category !== 'all') {
      filteredProducts = filteredProducts.filter(
        product => product.category === filters.category
      )
    }

    if (filters.status && filters.status !== 'all') {
      filteredProducts = filteredProducts.filter(
        product => product.status === filters.status
      )
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      filteredProducts = filteredProducts.filter(
        product =>
          product.name.toLowerCase().includes(searchTerm) ||
          product.vendor.toLowerCase().includes(searchTerm) ||
          product.description.toLowerCase().includes(searchTerm)
      )
    }

    // Apply sorting
    filteredProducts.sort((a, b) => {
      let aValue: string | number | Date | undefined = a[filters.sortBy!]
      let bValue: string | number | Date | undefined = b[filters.sortBy!]

      // Handle different data types
      if (filters.sortBy === 'createdAt') {
        aValue = new Date(aValue).getTime()
        bValue = new Date(bValue).getTime()
      } else if (typeof aValue === 'string') {
        aValue = aValue?.toString().toLowerCase()
        bValue = bValue?.toString().toLowerCase()
      }

      if (filters.sortOrder === 'asc') {
        return aValue < bValue! ? -1 : aValue > bValue! ? 1 : 0
      } else {
        return aValue > bValue! ? -1 : aValue < bValue! ? 1 : 0
      }
    })

    // Calculate pagination
    const totalItems = filteredProducts.length
    const totalPages = Math.ceil(totalItems / filters.limit!)
    const startIndex = (filters.page! - 1) * filters.limit!
    const endIndex = startIndex + filters.limit!
    
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex)

    const response: ProductsResponse = {
      products: paginatedProducts,
      meta: {
        currentPage: filters.page!,
        totalPages,
        totalItems,
        itemsPerPage: filters.limit!,
        hasNextPage: filters.page! < totalPages,
        hasPreviousPage: filters.page! > 1,
      }
    }

    return NextResponse.json({
      data: response,
      success: true,
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      {
        data: null,
        success: false,
        message: 'Internal server error',
      },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Basic validation
    if (!body.name || !body.price || !body.vendor) {
      return NextResponse.json(
        {
          data: null,
          success: false,
          message: 'Missing required fields: name, price, vendor',
        },
        { status: 400 }
      )
    }

    // Create new product
    const newProduct: Product = {
      id: `product-${Date.now()}`,
      name: body.name,
      price: parseFloat(body.price),
      stockQuantity: parseInt(body.stockQuantity) || 0,
      category: body.category,
      status: body.status || 'active',
      description: body.description || '',
      images: body.images || [],
      vendor: body.vendor,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    // In a real app, you would save this to a database
    mockProducts.unshift(newProduct)

    return NextResponse.json(
      {
        data: newProduct,
        success: true,
        message: 'Product created successfully',
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json(
      {
        data: null,
        success: false,
        message: 'Internal server error',
      },
      { status: 500 }
    )
  }
}