import adminOrderService from './admin-order-service';

class AdminOrderRepository {
  async fetchAllOrders() {
    const response = await adminOrderService.fetchAllOrders();

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not fetch admin orders!');
    }

    return response.data;
  }
}

const adminOrderRepository = new AdminOrderRepository();
export default adminOrderRepository;
