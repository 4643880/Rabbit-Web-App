import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Product price is required']
    },
    discountPrice: {
      type: Number
    },
    countInStock: {
      type: Number,
      required: [true, 'Stock count is required'],
      min: [0, 'Stock count cannot be negative'],
      default: 0
    },
    sku: {
      type: String,
      required: [true, 'SKU is required'],
      unique: true,
      trim: true,
      uppercase: true // ensures consistency like "ABC123"
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true
    },

    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true
    },
    sizes: {
      type: [String],
      required: [true, 'Sizes are required'],
      validate: {
        validator: val => val.length > 0,
        message: 'At least one size is required'
      }
    },
    colors: {
      type: [String],
      required: [true, 'Colors are required'],
      validate: {
        validator: val => val.length > 0,
        message: 'At least one color is required'
      }
    },
    collections: {
      type: String,
      required: [true, 'Collection is required'],
      trim: true
    },
    material: {
      type: String,
      required: [true, 'Material is required'],
      trim: true
    },
    gender: {
      type: String,
      required: [true, 'Gender is required'],
      enum: ['men', 'women', 'unisex', 'kids'],
      lowercase: true, // always stores in lowercase
      trim: true
    },
    images: [
      {
        url: {
          type: String,
          required: [true, 'Image URL is required'],
          trim: true
        },
        altText: {
          type: String,
          trim: true,
          default: ''
        }
      }
    ],
    isFeatured: {
      type: Boolean,
      default: false
    },
    isPublished: {
      type: Boolean,
      default: false
    },
    rating: {
      type: Number,
      default: 0
    },
    numReviews: {
      type: Number,
      default: 0,
      min: [0, 'Number of reviews cannot be negative']
    },
    tags: {
      type: [String],
      default: [],
      trim: true,
      lowercase: true
    },
    userRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    metaTitle: {
      type: String,
      trim: true,
      maxlength: 60 // SEO best practice: keep under ~60 characters
    },
    metaDescription: {
      type: String,
      trim: true,
      maxlength: 160 // SEO best practice: keep under ~160 characters
    },
    metaKeywords: {
      type: [String],
      trim: true,
      default: []
    },
    dimensions: {
      length: { type: Number, default: 0 }, // in cm or inches
      width: { type: Number, default: 0 },
      height: { type: Number, default: 0 }
    },
    weight: {
      type: Number,
      default: 0,
      min: [0, 'Weight cant be negative']
    }
  },
  { timestamps: true }
);

const Product = mongoose.model('Product', productSchema);

export default Product;
