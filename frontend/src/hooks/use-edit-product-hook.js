import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router';
import { selectSelectedProduct } from '../features/products/products-selectors';
import { useState } from 'react';
import { useEffect } from 'react';

import { toast } from 'sonner';
import { ROUTES } from '../routes/routes';
import { fetchSingleProductById } from '../features/products/products-thunk';
import {
  updateAdminProduct,
  uploadProductImage
} from '../features/adminProduct/admin-product-thunk';

const useEditProductHook = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const selectedProduct = useSelector(selectSelectedProduct);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors }
  } = useForm();

  // fetch product
  useEffect(() => {
    console.log('test', id);
    if (id) {
      dispatch(fetchSingleProductById(id)); // after fetching it will store values of product in selectedproduct
    }
  }, [dispatch, id]);

  // fill form or reset
  useEffect(() => {
    if (selectedProduct) {
      reset({
        productName: selectedProduct.name,
        productDesc: selectedProduct.description,
        productPrice: selectedProduct.price,
        countInStock: selectedProduct.countInStock,
        sku: selectedProduct.sku,
        sizes: selectedProduct.sizes?.join(', '),
        colors: selectedProduct.colors?.join(', ')
      });
      setUploadedImages(selectedProduct.images || []);
    }
  }, [reset, selectedProduct]);

  //  IMAGE UPLOAD ONLY
  const handleImageUpload = async files => {
    const toastId = toast.loading('Uploading images...');

    try {
      setUploading(true);

      const uploaded = [];

      for (const file of files) {
        const formData = new FormData();
        formData.append('image', file);

        const response = await dispatch(uploadProductImage(formData)).unwrap();
        uploaded.push(response);
      }

      setUploadedImages(prev => [...prev, ...uploaded]);

      toast.success('Images uploaded successfully', {
        id: toastId
      });
    } catch (err) {
      toast.error(err?.message || 'Image upload failed', {
        id: toastId
      });
    } finally {
      setUploading(false);
    }
  };

  // const handleRemoveImage = imageIndex => {
  //   setUploadedImages(prev => prev.filter((_, idx) => idx !== imageIndex));
  // };

  const handleEditProduct = async data => {
    const toastId = toast.loading('Updating product...');

    try {
      setSubmitting(true);
      const payload = {
        name: data.productName,
        description: data.productDesc,
        price: Number(data.productPrice),
        countInStock: Number(data.countInStock),
        sku: data.sku,
        sizes: data.sizes.split(',').map(item => item.trim()),
        colors: data.colors.split(',').map(item => item.trim()),
        images: uploadedImages
      };

      await dispatch(updateAdminProduct({ id, ...payload })).unwrap();
      toast.success('Product updated successfully', {
        id: toastId
      });

      navigate(ROUTES.ADMIN.PRODUCTS);
    } catch (err) {
      toast.error(err?.message || 'Product update failed', {
        id: toastId
      });
    } finally {
      setSubmitting(false);
    }
  };

  return {
    register,
    handleSubmit,
    watch,
    errors,
    uploading,
    submitting,
    uploadedImages,
    handleImageUpload,
    handleEditProduct
  };
};

export default useEditProductHook;
