import Order from '../models/order.model.js';

class OrderRepository {
  async createOrder(orderData) {
    return await Order.create(orderData);
  }

  async findOrderById(orderId) {
    return await Order.findById(orderId).populate('userRef', 'name email');
  }

  async findOrderByIdAndDelete(orderId) {
    const deletedOrder = await Order.findByIdAndDelete(orderId);
    return { id: orderId, deletedOrder };
  }

  async findAllMyOrders(userId) {
    return await Order.find({ userRef: userId }).sort({ createdAt: -1 });
  }
}

const orderRepository = new OrderRepository();
export default orderRepository;
