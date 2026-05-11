import StatusCodes from '../constants/status_codes.js';
import cartRepository from '../repositories/cart.repository.js';
import checkoutRepository from '../repositories/checkout.repository.js';
import orderRepository from '../repositories/order.repository.js';
import ApiError from '../utils/api_error_handler.js';

class CheckoutService {
  async finalizeCheckout(getCheckoutId) {
    const checkout = await checkoutRepository.findCheckoutById(getCheckoutId);

    if (!checkout) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'Checkout not found!');
    }

    const isCOD = checkout.paymentMethod === 'cash_on_delivery';

    if (!checkout.isPaid && !isCOD) {
      throw new ApiError(
        StatusCodes.BAD_REQUEST,
        'Checkout cannot be finalized until payment is completed'
      );
    }

    if (checkout.isFinalized) {
      throw new ApiError(StatusCodes.BAD_REQUEST, 'Checkout already finalized');
    }

    // Create an order from checkout data
    await orderRepository.createOrder({
      userRef: checkout.userRef,
      orderItems: checkout.checkoutItems,
      shippingAddress: checkout.shippingAddress,
      paymentMethod: checkout.paymentMethod,
      totalPrice: checkout.totalPrice,
      isPaid: checkout.isPaid,
      paidAt: checkout.paidAt,
      paymentStatus: checkout.paymentStatus
    });

    const finalizedCheckout = await checkoutRepository.updateFinalize(checkout);

    // Delete Cart Associated with user
    await cartRepository.deleteCartByUserId(checkout.userRef);

    return finalizedCheckout;
  }
  async updateCheckoutToPaid({ checkoutId, paymentDetails, paymentStatus }) {
    const checkout = await checkoutRepository.findCheckoutById(checkoutId);

    if (!checkout) {
      throw new ApiError(404, 'Checkout not found!');
    }

    let finalPaymentStatus = paymentStatus;
    let finalPaymentDetails = paymentDetails;

    // =========================
    // CASE 1: COD FLOW
    // =========================
    if (paymentDetails.paymentGateway === 'cash_on_delivery') {
      finalPaymentStatus = 'pending';

      finalPaymentDetails = {
        paymentGateway: 'cash_on_delivery',
        amount: checkout.totalPrice,
        transactionId: `COD_${Date.now()}`
      };
    }

    // =========================
    // CASE 2: ONLINE PAYMENT
    // =========================
    if (
      paymentDetails.paymentGateway === 'paypal' ||
      paymentDetails.paymentGateway === 'stripe'
    ) {
      if (paymentStatus !== 'paid') {
        throw new ApiError(400, 'Invalid payment status for online payment');
      }

      finalPaymentStatus = 'paid';
    }

    const updatedCheckout = await checkoutRepository.updatePaymentStatus(
      checkout,
      finalPaymentStatus,
      finalPaymentDetails
    );

    return updatedCheckout;
  }

  async createCheckout(getData, newVerifiedUserId) {
    const { checkoutItems, shippingAddress, paymentMethod, totalPrice } =
      getData;

    const checkoutData = {
      userRef: newVerifiedUserId,
      checkoutItems,
      shippingAddress,
      paymentMethod,
      totalPrice,
      isPaid: false,
      paymentStatus: 'pending'
    };

    const checkout = await checkoutRepository.createCheckout(checkoutData);
    return checkout;
  }
}

const checkoutService = new CheckoutService();
export default checkoutService;
