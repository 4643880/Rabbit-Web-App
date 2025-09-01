import StatusCodes from '../constants/status_codes.js';
import productRepository from '../repositories/product.repository.js';
import ApiError from '../utils/api_error_handler.js';

class ProductService {
  async getNewArrivals() {
    const newArrivals = await productRepository.getNewArrivals();

    if (!newArrivals) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'No new arrivals found!');
    }

    return newArrivals;
  }

  async getBestSeller() {
    const bestSeller = await productRepository.getBestSeller();

    if (!bestSeller) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'Best seller not found!');
    }

    return bestSeller;
  }

  async getSimilarProducts(getId) {
    const currentProduct = await productRepository.findProductById(getId);

    if (!currentProduct) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        'Product not found with given ID!'
      );
    }

    const similarProducts = await productRepository.getSimilarProducts(
      getId,
      currentProduct.gender,
      currentProduct.category
    );

    return similarProducts;
  }

  async getProduct(getId) {
    const product = await productRepository.findProductById(getId);

    if (!product) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        'Product not found with given ID!'
      );
    }

    return product;
  }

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

      // Visualization:
      // myQuery = {
      //   collection: "Top Wear"
      // };
    }

    if (category && category.toLowerCase() !== 'all') {
      myQuery.category = category;
    }

    if (gender) {
      myQuery.gender = gender;
    }

    const setInFilterFunc = (field, value) => {
      if (value) {
        myQuery[field] = { $in: value.split(',') }; // db.collection.find({ sizes: { $in: ["s", "m", "l"] } })
      }

      // Visualization:
      // myQuery = {
      //   sizes: { $in: ['s', 'm', 'l'] }
      // };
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
        myQuery.price.$gte = Number(minPrice); // greater than or equal to {price}
      }

      if (maxPrice) {
        myQuery.price.$lte = Number(maxPrice); // less than or equal to
      }

      // Visualization:
      // myQuery = {
      //   price: { $gte: 500, $lte: 1000 }
      // };
    }

    if (search) {
      const regex = { $regex: search, $options: 'i' }; // case insensitive searching
      myQuery.$or = [{ name: regex }, { description: regex }];

      // Visualization:
      // myQuery = {
      //   $or: [
      //     { name: { $regex: 'shirt', $options: 'i' } },
      //     { description: { $regex: 'shirt', $options: 'i' } }
      //   ]
      // };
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

    /*
    // Complete Filter Visualization with sorting and limiting
    myQuery = {
      collection: 'Top Wear',
      category: 'Shirts',
      gender: 'Male',
      sizes: { $in: ['s', 'm', 'l'] },
      material: { $in: ['cotton', 'polyester'] },
      brands: { $in: ['Nike', 'Adidas'] },
      colors: { $in: ['red'] },
      price: { $gte: 500, $lte: 1000 },
      $or: [
        { name: { $regex: 'shirt', $options: 'i' } },
        { description: { $regex: 'shirt', $options: 'i' } }
      ]
    };

    mySort = { price: 1 };
    myLimit = 20;
    */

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
