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

  async updateOrderDeliveryStatus({ id, orderStatus }) {
    const response = await adminOrderService.updateOrderDeliveryStatus({
      id,
      orderStatus
    });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(
        payload?.message || 'Could not fetch update order delivery status!'
      );
    }

    return response.data;
  }
  async deleteOrder(id) {
    const response = await adminOrderService.deleteOrder(id);

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not delete order!');
    }

    return response.data;
  }
}

const adminOrderRepository = new AdminOrderRepository();
export default adminOrderRepository;
