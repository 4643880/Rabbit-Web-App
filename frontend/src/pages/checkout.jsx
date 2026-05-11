import { PaypalButton } from '../components';
import useCheckoutHook from '../hooks/use-checkout-hook';
import { TEXTS } from '..//constants/texts';
import { useSelector } from 'react-redux';
import { selectCart } from '../features/cart/cart-selectors';
import { selectUser } from '../features/auth/auth-selectors';

const Checkout = () => {
  const {
    checkoutId,
    shippingDetails,
    updateShippingDetails,
    handleCreateCheckout,
    handlePaymentSuccess,
    cartProducts,
    paymentMethod,
    setPaymentMethod
  } = useCheckoutHook();

  const cart = useSelector(selectCart);
  const user = useSelector(selectUser);

  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto py-10 px-6 tracking-tighter'>
      {/* Left Part */}
      <div className='bg-white rounded-lg p-6'>
        <h2 className='text-2xl uppercase mb-6'>{TEXTS.CHECKOUT.TITLE}</h2>
        <form onSubmit={handleCreateCheckout}>
          <h3 className='text-lg mb-4'>{TEXTS.CHECKOUT.CONTACT_DETAILS}</h3>

          {/* Email Address */}
          <div className='mb-4'>
            <label htmlFor='' className='block text-gray-700'>
              {TEXTS.CHECKOUT.EMAIL}
            </label>
            <input
              type='email'
              value={user?.email}
              className='w-full p-2 border rounded'
              disabled={true}
            />
          </div>

          <h3 className='text-lg mb-4'>{TEXTS.CHECKOUT.DELIVERY}</h3>
          <div className='mb-4 grid grid-cols-2 gap-4'>
            {/* First Name */}
            <div>
              <label htmlFor='' className='block text-gray-700'>
                {TEXTS.CHECKOUT.FIRST_NAME}
              </label>
              <input
                type='text'
                className='w-full p-2 border rounded'
                value={shippingDetails.firstName}
                name='firstName'
                onChange={updateShippingDetails}
                required={true}
              />
            </div>

            {/* Last Name */}
            <div>
              <label htmlFor='' className='block text-gray-700'>
                {TEXTS.CHECKOUT.LAST_NAME}
              </label>
              <input
                type='text'
                className='w-full p-2 border rounded'
                value={shippingDetails.lastName}
                name='lastName'
                onChange={updateShippingDetails}
                required={true}
              />
            </div>
          </div>

          {/* Address */}
          <div className='mb-4'>
            <label htmlFor='' className='block text-gray-700'>
              {TEXTS.CHECKOUT.ADDRESS}
            </label>
            <input
              type='text'
              value={shippingDetails.address}
              name='address'
              onChange={updateShippingDetails}
              className='w-full p-2 border rounded'
              required={true}
            />
          </div>

          <div className='mb-4 grid grid-cols-2 gap-4'>
            {/* City */}
            <div>
              <label htmlFor='' className='block text-gray-700'>
                {TEXTS.CHECKOUT.CITY}
              </label>
              <input
                type='text'
                className='w-full p-2 border rounded'
                value={shippingDetails.city}
                name='city'
                onChange={updateShippingDetails}
                required={true}
              />
            </div>

            {/* Postal Code */}
            <div>
              <label htmlFor='' className='block text-gray-700'>
                {TEXTS.CHECKOUT.POSTAL_CODE}
              </label>
              <input
                type='text'
                className='w-full p-2 border rounded'
                value={shippingDetails.postalCode}
                name='postalCode'
                onChange={updateShippingDetails}
                required={true}
              />
            </div>
          </div>

          {/* Country */}
          <div className='mb-4'>
            <label htmlFor='' className='block text-gray-700'>
              {TEXTS.CHECKOUT.COUNTRY}
            </label>
            <input
              type='text'
              value={shippingDetails.country}
              name='country'
              onChange={updateShippingDetails}
              className='w-full p-2 border rounded'
              required={true}
            />
          </div>

          {/* Phone Number */}
          <div className='mb-4'>
            <label htmlFor='' className='block text-gray-700'>
              {TEXTS.CHECKOUT.PHONE_NUMBER}
            </label>
            <input
              type='tel'
              value={shippingDetails.phoneNumber}
              name='phoneNumber'
              onChange={updateShippingDetails}
              className='w-full p-2 border rounded'
              required={true}
            />
          </div>

          <div className='mb-4'>
            <label className='block text-gray-700 mb-2'>Payment Method</label>

            <div className='flex gap-6'>
              {/* PayPal */}
              <label className='flex items-center gap-2'>
                <input
                  type='radio'
                  value='paypal'
                  checked={paymentMethod === 'paypal'}
                  onChange={e => setPaymentMethod(e.target.value)}
                />
                PayPal
              </label>

              {/* COD */}
              <label className='flex items-center gap-2'>
                <input
                  type='radio'
                  value='cash_on_delivery'
                  checked={paymentMethod === 'cash_on_delivery'}
                  onChange={e => setPaymentMethod(e.target.value)}
                />
                Cash on Delivery
              </label>
            </div>
          </div>

          <div className='mt-6'>
            {/* STEP 1: Create Checkout */}
            {!checkoutId ? (
              <button
                type='submit'
                className='w-full bg-black text-white py-3 rounded'
              >
                {TEXTS.CHECKOUT.CONTINUE_TO_PAYMENT}
              </button>
            ) : (
              <>
                {/* STEP 2: PAYPAL */}
                {paymentMethod === 'paypal' && (
                  <div>
                    <h3 className='text-lg mb-4'>
                      {TEXTS.CHECKOUT.PAY_WITH_PAYPAL}
                    </h3>

                    <PaypalButton
                      getAmount={cart.data.totalPrice}
                      getOnSuccessFunc={handlePaymentSuccess}
                      getOnErrorFunc={err =>
                        alert(TEXTS.CHECKOUT.PAYMENT_FAILED, err)
                      }
                    />
                  </div>
                )}

                {/* STEP 3: COD */}
                {paymentMethod === 'cash_on_delivery' && (
                  <button
                    onClick={async () => {
                      if (!checkoutId) {
                        await handleCreateCheckout();
                      }

                      await handlePaymentSuccess({
                        paymentGateway: 'cash_on_delivery'
                      });
                    }}
                    className='w-full bg-black text-white py-3 rounded'
                  >
                    Place Order (Cash on Delivery)
                  </button>
                )}
              </>
            )}
          </div>
        </form>
      </div>

      {/* Right Part */}

      <div className='bg-gray-50 p-6 rounded-lg '>
        <h3 className='text-lg mb-4'>{TEXTS.CHECKOUT.ORDER_SUMMARY}</h3>
        <div className='border-t py-4 mb-4'>
          {cartProducts.map((eachProduct, idx) => (
            <div
              key={idx}
              className='flex items-start justify-between py-2 border-b'
            >
              <div className='flex items-start w-full'>
                <img
                  src={eachProduct.image}
                  alt={eachProduct.name}
                  className='w-24 h-24 object-cover mr-4'
                />
                <div className=''>
                  <h3 className='text-md whitespace-nowrap'>
                    {eachProduct.name}
                  </h3>
                  <p className='text-gray-500'>
                    {TEXTS.CHECKOUT.SIZE}: {eachProduct.size}
                  </p>
                  <p className='text-gray-500'>
                    {TEXTS.CHECKOUT.COLOR}: {eachProduct.color}
                  </p>
                </div>
              </div>
              <div className='text-xl'>
                ${eachProduct.price.toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        {/* Subtotal Price  */}
        <div className='flex justify-between items-center text-lg mb-4'>
          <p className=''>{TEXTS.CHECKOUT.SUBTOTAL}</p>
          <p className=''>${cart.data.totalPrice.toLocaleString()}</p>
        </div>

        {/* Shipping */}
        <div className='flex justify-between items-center text-lg'>
          <p className=''>{TEXTS.CHECKOUT.SHIPPING}</p>
          <p className=''>{TEXTS.CHECKOUT.SHIPPING_FREE}</p>
        </div>

        {/* Total Price */}
        <div className='flex justify-between items-center text-lg mt-4 border-t pt-4'>
          <p className=''>{TEXTS.CHECKOUT.TOTAL}</p>
          <p className=''>${cart.data.totalPrice.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
