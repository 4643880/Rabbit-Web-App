import productRepository from '../repositories/product.repository.js';

class ProductService {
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
    userRef,
    dimensions,
    weight
  }) {
    return await productRepository.createProduct({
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
      userRef,
      dimensions,
      weight
    });
  }
}

const productService = new ProductService();
export default productService;
