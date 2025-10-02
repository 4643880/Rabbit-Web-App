import Order from '../models/order.model.js';
import orderRepository from './order.repository.js';

class AdminOrderRepository {
  async getAlLOrders() {
    // return await Order.find({}).populate("userRef", "name email");
    return await Order.aggregate([
      {
        $lookup: {
          from: 'users',
          localField: 'userRef',
          foreignField: '_id',
          as: 'userRef'
        }
      },
      {
        $unwind: {
          // convert array into object
          path: '$userRef'
        }
      },
      {
        $project: {
          // what items i want to include from both tables
          // From table Users Collection
          'userRef.name': 1,
          'userRef.email': 1,

          // From Orders Collection
          _id: 1,
          shippingAddress: 1,
          orderItems: 1,
          paymentMethod: 1,
          totalPrice: 1,
          isPaid: 1,
          paidAt: 1,
          paymentStatus: 1,
          isDelivered: 1,
          orderStatus: 1,
          createdAt: 1,
          updatedAt: 1,
          __v: 1
        }
      }
    ]);
  }

  async updateOrderStatus(orderId, orderStatus) {
    const order = await orderRepository.findOrderById(orderId);

    order.orderStatus = orderStatus;
    order.isDelivered = orderStatus === 'delivered' ? true : order.isDelivered;
    order.deliveredAt =
      orderStatus === 'delivered' ? new Date() : order.deliveredAt;

    await order.save();

    return order;
  }

  async deleteOrder(orderId) {
    return await orderRepository.findOrderByIdAndDelete(orderId);
  }
}

const adminOrderRepository = new AdminOrderRepository();
export default adminOrderRepository;
