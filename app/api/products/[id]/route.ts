import { NextRequest, NextResponse } from 'next/server'
import { mockProducts } from '@/lib/mock-data'
import { Product } from '@/types'

interface RouteContext {
  params: {
    id: string
  }
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const product = mockProducts.find(p => p.id === params.id)
    
    if (!product) {
      return NextResponse.json(
        {
          data: null,
          success: false,
          message: 'Product not found',
        },
        { status: 404 }
      )
    }

    return NextResponse.json({
      data: product,
      success: true,
    })
  } catch (error) {
    console.error('Error fetching product:', error)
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

export async function PUT(request: NextRequest, { params }: RouteContext) {
  try {
    const body = await request.json()
    const productIndex = mockProducts.findIndex(p => p.id === params.id)
    
    if (productIndex === -1) {
      return NextResponse.json(
        {
          data: null,
          success: false,
          message: 'Product not found',
        },
        { status: 404 }
      )
    }

    // Update product
    const updatedProduct: Product = {
      ...mockProducts[productIndex],
      ...body,
      id: params.id, // Ensure ID doesn't change
      updatedAt: new Date().toISOString(),
    }

    mockProducts[productIndex] = updatedProduct

    return NextResponse.json({
      data: updatedProduct,
      success: true,
      message: 'Product updated successfully',
    })
  } catch (error) {
    console.error('Error updating product:', error)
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

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  try {
    const productIndex = mockProducts.findIndex(p => p.id === params.id)
    
    if (productIndex === -1) {
      return NextResponse.json(
        {
          data: null,
          success: false,
          message: 'Product not found',
        },
        { status: 404 }
      )
    }

    // Remove product
    const deletedProduct = mockProducts.splice(productIndex, 1)[0]

    return NextResponse.json({
      data: deletedProduct,
      success: true,
      message: 'Product deleted successfully',
    })
  } catch (error) {
    console.error('Error deleting product:', error)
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