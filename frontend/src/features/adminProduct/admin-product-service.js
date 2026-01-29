import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class AdminProductService {
  getAllProducts = async () => {
    const response = await api.get(API_ENDPOINTS.ADMIN.PRODUCT.LIST);
    return response;
  };

  createProduct = async ({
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
  }) => {
    const response = await api.post(API_ENDPOINTS.ADMIN.PRODUCT.CREATE, {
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
    return response;
  };

  updateProduct = async ({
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
  }) => {
    const response = await api.put(API_ENDPOINTS.ADMIN.PRODUCT.UPDATE(id), {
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
    return response;
  };

  deleteProduct = async ({ id }) => {
    const response = await api.delete(API_ENDPOINTS.ADMIN.PRODUCT.DELETE(id));
    return response;
  };
}

const adminProductService = new AdminProductService();
export default adminProductService;
