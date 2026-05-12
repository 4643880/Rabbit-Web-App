import productService from '../products/product-service.js';

class ProductRepository {
  async uploadProduct(formData) {
    const response = await productService.uploadProduct(formData);

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not upload product!');
    }

    return payload.data;
  }

  async fetchSingleProductById(productId) {
    const response = await productService.fetchSingleProductById(productId);

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not fetch product!');
    }

    return payload.data;
  }

  async updateProduct(productId, productData) {
    const response = await productService.updateProduct(productId, productData);

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not update product!');
    }

    return payload.data;
  }

  async fetchSimilarProducts(productId) {
    const response = await productService.fetchSimilarProducts(productId);

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not fetch similar products!');
    }

    return payload.data;
  }

  async fetchProducts({
    collections,
    category,
    gender,
    sizes,
    colors,
    minPrice,
    maxPrice,
    material,
    brands,
    sortBy,
    search,
    limit
  }) {
    // build filters object
    const productFilters = {
      collections,
      category,
      gender,
      sizes,
      colors,
      minPrice,
      maxPrice,
      material,
      brands,
      sortBy,
      search,
      limit
    };

    const query = new URLSearchParams(); // Creating new URL

    Object.entries(productFilters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        query.append(key, value);
      }
    });

    const response = await productService.fetchProducts(productFilters);

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not fetch products!');
    }

    return payload.data;
  }

  async fetchNewArrivals() {
    const response = await productService.fetchNewArrivals();

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not fetch new arrivals!');
    }

    return payload.data;
  }

  async fetchBestSeller() {
    const response = await productService.fetchBestSeller();

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not fetch best seller!');
    }

    return payload.data;
  }
}

const productRepository = new ProductRepository();
export default productRepository;
