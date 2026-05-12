import adminOrderService from './admin-order-service';

class AdminOrderRepository {
  async fetchAllOrders() {
    const response = await adminOrderService.fetchAllOrders();

    const payload = response.data;

    console.log(response.data);
    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not fetch admin orders!');
    }

    return payload.data;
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

    return payload.data;
  }
  async deleteOrder(id) {
    const response = await adminOrderService.deleteOrder(id);

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not delete order!');
    }

    return payload.data;
  }
}

const adminOrderRepository = new AdminOrderRepository();
export default adminOrderRepository;
