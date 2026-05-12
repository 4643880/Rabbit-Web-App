import adminProductService from './admin-product-service';

class AdminProductRepository {
  async uploadImage(formData) {
    const response = await adminProductService.uploadImage(formData);

    if (!response?.data?.success) {
      throw new Error(response?.data?.message || 'Upload failed');
    }

    return response.data.data;
  }

  async getAllProducts() {
    const response = await adminProductService.getAllProducts();

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not fetch admin products!');
    }

    return payload.data;
  }

  async createProduct({
    name,
    description,
    price,
    discountPrice,
    countInStock,
    sku,
    category,
    brand,
    sizes,
    colors,
    collections,
    material,
    gender,
    images,
    isFeatured,
    isPublished,
    tags,
    dimensions,
    weight
  }) {
    const response = await adminProductService.createProduct({
      name,
      description,
      price,
      discountPrice,
      countInStock,
      sku,
      category,
      brand,
      sizes,
      colors,
      collections,
      material,
      gender,
      images,
      isFeatured,
      isPublished,
      tags,
      dimensions,
      weight
    });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not create product!');
    }

    return response.data;
  }

  async updateAdminProduct({
    id,
    name,
    description,
    price,
    discountPrice,
    countInStock,
    sku,
    category,
    brand,
    sizes,
    colors,
    collections,
    material,
    gender,
    images,
    isFeatured,
    isPublished,
    tags,
    dimensions,
    weight
  }) {
    const response = await adminProductService.updateAdminProduct({
      id,
      name,
      description,
      price,
      discountPrice,
      countInStock,
      sku,
      category,
      brand,
      sizes,
      colors,
      collections,
      material,
      gender,
      images,
      isFeatured,
      isPublished,
      tags,
      dimensions,
      weight
    });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not update product!');
    }

    return response.data;
  }

  async deleteProduct({ id }) {
    const response = await adminProductService.deleteProduct({
      id
    });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not delete product!');
    }

    return response.data;
  }
}

const adminProductRepository = new AdminProductRepository();
export default adminProductRepository;
