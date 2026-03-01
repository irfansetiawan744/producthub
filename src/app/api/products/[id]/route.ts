import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import { existsSync } from 'fs';
import { unlink } from 'fs/promises';

// GET /api/products/[id] - Detail produk
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await db.product.findUnique({
      where: { id: parseInt(id) },
    });

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    );
  }
}

// PUT /api/products/[id] - Update produk
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const formData = await request.formData();
    const name = formData.get('name') as string;
    const description = formData.get('description') as string;
    const price = parseFloat(formData.get('price') as string);
    const imageFile = formData.get('image') as File | null;
    const keepExistingImage = formData.get('keepExistingImage') === 'true';

    // Validate required fields
    if (!name || isNaN(price)) {
      return NextResponse.json(
        { error: 'Name and valid price are required' },
        { status: 400 }
      );
    }

    // Check if product exists
    const existingProduct = await db.product.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingProduct) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    let imagePath = existingProduct.image;

    // Handle image upload
    if (imageFile && imageFile.size > 0) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(imageFile.type)) {
        return NextResponse.json(
          { error: 'Invalid file type. Only images are allowed.' },
          { status: 400 }
        );
      }

      // Generate unique filename
      const bytes = await imageFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const fileExtension = imageFile.name.split('.').pop() || 'jpg';
      const uniqueFilename = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExtension}`;
      
      // Ensure uploads directory exists
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      if (!existsSync(uploadsDir)) {
        await mkdir(uploadsDir, { recursive: true });
      }

      // Write new file
      const filePath = path.join(uploadsDir, uniqueFilename);
      await writeFile(filePath, buffer);
      
      // Delete old image if exists
      if (existingProduct.image) {
        const oldImagePath = path.join(process.cwd(), 'public', existingProduct.image);
        if (existsSync(oldImagePath)) {
          try {
            await unlink(oldImagePath);
          } catch {
            // Ignore errors when deleting old file
          }
        }
      }
      
      imagePath = `/uploads/${uniqueFilename}`;
    } else if (!keepExistingImage) {
      // If not keeping existing image and no new image, remove the image
      if (existingProduct.image) {
        const oldImagePath = path.join(process.cwd(), 'public', existingProduct.image);
        if (existsSync(oldImagePath)) {
          try {
            await unlink(oldImagePath);
          } catch {
            // Ignore errors when deleting old file
          }
        }
      }
      imagePath = null;
    }

    // Update product in database
    const product = await db.product.update({
      where: { id: parseInt(id) },
      data: {
        name,
        description: description || null,
        price,
        image: imagePath,
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json(
      { error: 'Failed to update product' },
      { status: 500 }
    );
  }
}

// DELETE /api/products/[id] - Hapus produk
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Check if product exists
    const existingProduct = await db.product.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingProduct) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    // Delete image file if exists
    if (existingProduct.image) {
      const imagePath = path.join(process.cwd(), 'public', existingProduct.image);
      if (existsSync(imagePath)) {
        try {
          await unlink(imagePath);
        } catch {
          // Ignore errors when deleting file
        }
      }
    }

    // Delete product from database
    await db.product.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    );
  }
}
