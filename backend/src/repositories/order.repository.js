import Order from '../models/order.model.js';

class OrderRepository {
  async createOrder(orderData) {
    return await Order.create(orderData);
  }

  async findOrderById(orderId) {
    return await Order.findById(orderId).populate('userRef', 'name email');
  }
}

const orderRepository = new OrderRepository();
export default orderRepository;
