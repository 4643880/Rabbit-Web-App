import StatusCodes from '../constants/status_codes.js';
import productRepository from '../repositories/product.repository.js';
import ApiError from '../utils/api_error_handler.js';

class ProductService {
  async getAllProducts(queryParams) {
    // Get All Products with Optional query Filters
    const {
      collection,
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
    } = queryParams;

    let myQuery = {};

    // Apply filters
    if (collection && collection.toLowerCase() !== 'all') {
      myQuery.collection = collection;
    }

    if (category && category.toLowerCase() !== 'all') {
      myQuery.category = category;
    }

    if (gender) {
      myQuery.gender = gender;
    }

    const setInFilterFunc = (field, value) => {
      if (value) {
        myQuery[field] = { $in: value.split(',') };
      }
    };

    setInFilterFunc('material', material);
    setInFilterFunc('brands', brands);
    setInFilterFunc('sizes', sizes);

    if (colors) {
      myQuery.colors = { $in: [colors] };
    }

    // Price Filter
    if (minPrice || maxPrice) {
      // Create Empty Object
      myQuery.price = {};
      if (minPrice) {
        myQuery.price.$gte = Number(minPrice); // greater than or equal to
      }

      if (maxPrice) {
        myQuery.price.$lte = Number(maxPrice); // less than or equal to
      }
    }

    if (search) {
      const regex = { $regex: search, $options: 'i' }; // case insensitive searching
      myQuery.$or = [{ name: regex }, { description: regex }];
    }

    let sortOptions = {
      priceAsc: { price: 1 },
      priceDesc: { price: -1 },
      popularity: { rating: -1 }
    };

    const mySort = sortOptions[sortBy] || {};
    const myLimit = Number(limit) || 0;

    let products = await productRepository.getFilteredProducts(
      myQuery,
      mySort,
      myLimit
    );

    return products;
  }

  async deleteProduct(getId) {
    const deletedProduct = await productRepository.deleteProduct(getId);

    if (!deletedProduct) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        `Product with id ${getId} not found`
      );
    }

    return deletedProduct;
  }
  async updateProduct(getId, productData) {
    const fetchedProduct = await productRepository.findProductById(getId);

    if (!fetchedProduct) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        `Product with id ${getId} not found`
      );
    }

    Object.keys(productData).map(eachKey => {
      if (productData[eachKey] !== undefined && productData[eachKey] != null) {
        fetchedProduct[eachKey] = productData[eachKey];
      }
    });

    const updatedProduct = await fetchedProduct.save();

    return updatedProduct;
  }

  async createProduct(userRef, productData) {
    return await productRepository.createProduct({ ...productData, userRef });
  }
}

const productService = new ProductService();
export default productService;
