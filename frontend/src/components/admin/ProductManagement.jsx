import { Link } from 'react-router';
import useProductManagement from '../../hooks/use-product-management';
import { ROUTES } from '../../routes/routes';
import { TEXTS } from '../../constants/texts';
import LoadingSpinner from '../common/LoadingSpinner';

const ProductManagement = () => {
  const { productsList, loading, error, handleDeleteProduct } =
    useProductManagement();

  if (loading) {
    return <LoadingSpinner color='black' />;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className='max-w-7xl mx-auto p-6'>
      <h2 className='text-2xl font-bold mb-6'>
        {TEXTS.PAGES.PRODUCT_MANAGEMENT}
      </h2>
      <div className='overflow-x-auto shadow-md sm:rounded-lg'>
        <table className='min-w-full text-left text-gray-500 whitespace-nowrap'>
          <thead className='bg-gray-100 text-xs uppercase text-gray-700'>
            <tr>
              <th className='py-3 px-4'>{TEXTS.TABLE.NAME}</th>
              <th className='py-3 px-4'>{TEXTS.TABLE.PRICE}</th>
              <th className='py-3 px-4'>{TEXTS.TABLE.SKU}</th>
              <th className='py-3 px-4'>{TEXTS.TABLE.ACTIONS}</th>
            </tr>
          </thead>
          <tbody className=''>
            {productsList.length > 0 ? (
              productsList.map((eachProduct, idx) => (
                <tr
                  key={idx}
                  className='border-b hover:bg-gray-50 cursor-pointer'
                >
                  <td className='w-1/4 p-4 font-medium text-gray-900 '>
                    {eachProduct.name}
                  </td>
                  <td className='w-1/4 p-4'>{eachProduct.price}</td>
                  <td className='w-1/4 p-4'>{eachProduct.sku}</td>
                  <td className='w-1/4 p-4'>
                    <Link
                      to={ROUTES.ADMIN.EDIT_PRODUCT(eachProduct._id)}
                      className='bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-600 w-20 inline-block text-center'
                    >
                      {TEXTS.BUTTONS.EDIT}
                    </Link>
                    <button
                      onClick={() => handleDeleteProduct(eachProduct._id)}
                      className='bg-red-500 text-white px-2 py-1  rounded hover:bg-red-600 w-20 inline-block text-center'
                    >
                      {TEXTS.BUTTONS.DELETE}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className='p-4 text-center text-gray-500' colSpan={4}>
                  {TEXTS.MESSAGES.NO_PRODUCTS}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductManagement;
