import { BrowserRouter, Routes, Route, ScrollRestoration } from 'react-router';
import { Toaster } from 'sonner';
import { Toaster as MyToast } from 'react-hot-toast';
import {
  AdminLayout,
  EditProduct,
  OrderManagement,
  ProductDetails,
  ProductManagement,
  UserLayout,
  UserManagement
} from './components';
import {
  CollectionPage,
  Home,
  Login,
  Profile,
  Register,
  Checkout,
  OrderConfirmationPage,
  OrderDetails,
  MyOrders,
  AdminHome
} from './pages';
import ProtectedRoute from './components/common/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Toaster position='top-right' expand={false} duration={1000} />
      <MyToast position='top-right' reverseOrder={false} />
      <Routes>
        {/* User Layout */}
        <Route path='/' element={<UserLayout />}>
          <Route index element={<Home />}></Route>
          <Route path={'login'} element={<Login />}></Route>
          <Route path={'register'} element={<Register />}></Route>
          <Route path={'profile'} element={<Profile />}></Route>
          <Route
            path={'collections/:collection'}
            element={<CollectionPage />}
          ></Route>
          <Route
            path={'product/:getProductId'}
            element={<ProductDetails />}
          ></Route>
          <Route path={'checkout'} element={<Checkout />}></Route>
          <Route
            path={'order-confirmation'}
            element={<OrderConfirmationPage />}
          ></Route>
          <Route path={'order/:orderId'} element={<OrderDetails />}></Route>
          <Route path={'my-orders'} element={<MyOrders />}></Route>
        </Route>

        {/* Admin Layout */}
        <Route
          path='/admin'
          element={
            <ProtectedRoute adminOnly={true}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminHome />}></Route>
          <Route path='users' element={<UserManagement />}></Route>
          <Route path='products' element={<ProductManagement />}></Route>
          <Route
            path='products/:productId/edit'
            element={<EditProduct />}
          ></Route>
          <Route path='orders' element={<OrderManagement />}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
