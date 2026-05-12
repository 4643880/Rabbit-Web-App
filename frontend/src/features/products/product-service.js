import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class ProductService {
  fetchSingleProductById = async productId => {
    const response = await api.get(
      `${API_ENDPOINTS.PRODUCTS.DETAILS(productId)}`
    );
    return response;
  };

  updateProduct = async (productId, productData) => {
    return await api.put(
      `${API_ENDPOINTS.PRODUCTS.DETAILS(productId)}`,
      productData
    );
  };

  fetchProducts = async productFiltersQuery => {
    const response = await api.get(`${API_ENDPOINTS.PRODUCTS.LIST}`, {
      params: productFiltersQuery
    });
    return response;
  };

  fetchSimilarProducts = async productId => {
    const response = await api.get(
      `${API_ENDPOINTS.PRODUCTS.SIMILAR(productId)}`
    );
    return response;
  };

  fetchNewArrivals = async () => {
    const response = await api.get(`${API_ENDPOINTS.PRODUCTS.NEW_ARRIVALS}`);
    return response;
  };

  fetchBestSeller = async () => {
    const response = await api.get(`${API_ENDPOINTS.PRODUCTS.BEST_SELLER}`);
    return response;
  };

  uploadProduct = async formData => {
    const response = await api.post(API_ENDPOINTS.PRODUCTS.UPLOAD, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });

    return response;
  };
}

const productService = new ProductService();
export default productService;
