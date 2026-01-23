import orderService from './order-service';

class OrderRepository {
  async fetchOrders() {
    const response = await orderService.fetchOrders();

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not fetch orders!');
    }

    return response.data;
  }

  async findOrderById(orderId) {
    const response = await orderService.findOrderById(orderId);

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(
        payload?.message || 'Could not fetch order details by ID!'
      );
    }

    return response.data;
  }
}

const orderRepository = new OrderRepository();
export default orderRepository;
