import orderService from './order-service';

class OrdersRepository {
  async fetchOrders() {
    const response = await orderService.fetchOrders();

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not fetch orders!');
    }

    return response.data;
  }
}

const ordersRepository = new OrdersRepository();
export default ordersRepository;
