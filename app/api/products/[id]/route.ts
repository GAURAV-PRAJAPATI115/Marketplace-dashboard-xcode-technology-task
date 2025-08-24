import { NextRequest, NextResponse } from 'next/server'
import { mockProducts } from '@/lib/mock-data'
import { Product } from '@/types'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params // ✅ await because it's Promise<{id:string}>
    const product = mockProducts.find(p => p.id === id)

    if (!product) {
      return NextResponse.json(
        { data: null, success: false, message: 'Product not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ data: product, success: true })
  } catch (error) {
    console.error('Error fetching product:', error)
    return NextResponse.json(
      { data: null, success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = (await request.json()) as Partial<Product>
    const productIndex = mockProducts.findIndex(p => p.id === id)

    if (productIndex === -1) {
      return NextResponse.json(
        { data: null, success: false, message: 'Product not found' },
        { status: 404 }
      )
    }

    const updatedProduct: Product = {
      ...mockProducts[productIndex],
      ...body,
      id,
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
      { data: null, success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const productIndex = mockProducts.findIndex(p => p.id === id)

    if (productIndex === -1) {
      return NextResponse.json(
        { data: null, success: false, message: 'Product not found' },
        { status: 404 }
      )
    }

    const deletedProduct = mockProducts.splice(productIndex, 1)[0]

    return NextResponse.json({
      data: deletedProduct,
      success: true,
      message: 'Product deleted successfully',
    })
  } catch (error) {
    console.error('Error deleting product:', error)
    return NextResponse.json(
      { data: null, success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}
